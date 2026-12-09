import crypto from "crypto";
import { neon, NeonQueryFunction } from "@neondatabase/serverless";
import { DEFAULT_SITE_CONFIG } from "@/data/defaults";
import { SiteConfig } from "@/types/site";

export const MEDIA_QUOTA_BYTES = 512 * 1024 * 1024; // 512 MB Neon free tier
const MAX_HISTORY_VERSIONS = 10;

let _sql: NeonQueryFunction<false, false> | null = null;
let _initPromise: Promise<void> | null = null;

export function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

export function getSql(): NeonQueryFunction<false, false> {
  if (!_sql) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) {
      throw new Error("Thiếu biến môi trường DATABASE_URL (Neon Postgres).");
    }
    _sql = neon(url);
  }
  return _sql;
}

/**
 * Idempotently creates CMS tables on first request per cold start.
 */
export async function ensureCmsTables(): Promise<void> {
  if (!hasDatabaseUrl()) return;
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    const sql = getSql();
    await sql`
      CREATE TABLE IF NOT EXISTS cms_config (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_by TEXT
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS cms_config_history (
        id BIGSERIAL PRIMARY KEY,
        data JSONB NOT NULL,
        product_count INTEGER NOT NULL DEFAULT 0,
        collection_count INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        created_by TEXT
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS cms_media (
        id TEXT PRIMARY KEY,
        sha256 TEXT UNIQUE NOT NULL,
        filename TEXT NOT NULL,
        folder TEXT NOT NULL DEFAULT 'products',
        content_type TEXT NOT NULL,
        size_bytes INTEGER NOT NULL,
        data BYTEA NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        uploaded_by TEXT
      )
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_cms_media_created_at
      ON cms_media (created_at DESC)
    `;
  })().catch((err) => {
    _initPromise = null;
    throw err;
  });

  return _initPromise;
}

const BLOCKED_BLOB_HOST = "ttabee4msepufse0.public.blob.vercel-storage.com";

export function isBlockedBlobUrl(url: string | undefined): boolean {
  return Boolean(url && url.includes(BLOCKED_BLOB_HOST));
}

/**
 * Automatically replaces any dead URLs from the previously suspended Vercel Blob
 * store back to crisp built-in fallback images so zero broken images appear.
 */
export function sanitizeBlockedBlobUrls<T extends Partial<SiteConfig>>(
  cfg: T
): T {
  const next = JSON.parse(JSON.stringify(cfg)) as T;

  if (next.brand) {
    if (isBlockedBlobUrl(next.brand.logoUrl)) {
      next.brand.logoUrl = DEFAULT_SITE_CONFIG.brand.logoUrl;
    }
    if (isBlockedBlobUrl(next.brand.heroImageUrl)) {
      next.brand.heroImageUrl = DEFAULT_SITE_CONFIG.brand.heroImageUrl;
    }
  }

  if (next.about) {
    if (isBlockedBlobUrl(next.about.imageUrl)) {
      next.about.imageUrl = DEFAULT_SITE_CONFIG.about.imageUrl;
    }
    if (isBlockedBlobUrl(next.about.secondaryImage1)) {
      next.about.secondaryImage1 = DEFAULT_SITE_CONFIG.about.secondaryImage1;
    }
    if (isBlockedBlobUrl(next.about.secondaryImage2)) {
      next.about.secondaryImage2 = DEFAULT_SITE_CONFIG.about.secondaryImage2;
    }
  }

  if (Array.isArray(next.logisticsImages)) {
    next.logisticsImages = next.logisticsImages.map((u, idx) =>
      isBlockedBlobUrl(u)
        ? DEFAULT_SITE_CONFIG.logisticsImages[idx] ||
          "/images/logistics-sourcing.jpg"
        : u
    );
  }

  if (Array.isArray(next.newsImages)) {
    next.newsImages = next.newsImages.map((u, idx) =>
      isBlockedBlobUrl(u)
        ? DEFAULT_SITE_CONFIG.newsImages[idx] || "/images/news-benzoin.jpg"
        : u
    );
  }

  if (Array.isArray(next.collections)) {
    next.collections = next.collections.map((col) => {
      if (!isBlockedBlobUrl(col.imageUrl)) return col;
      const fallback =
        DEFAULT_SITE_CONFIG.collections.find((d) => d.id === col.id)
          ?.imageUrl || "/images/prod-coconut.jpg";
      return { ...col, imageUrl: fallback };
    });
  }

  if (Array.isArray(next.products)) {
    next.products = next.products.map((prod) => {
      const defProd = DEFAULT_SITE_CONFIG.products.find(
        (d) => d.id === prod.id
      );
      const imageUrl = isBlockedBlobUrl(prod.imageUrl)
        ? defProd?.imageUrl || "/images/prod-coconut.jpg"
        : prod.imageUrl;
      const gallery = Array.isArray(prod.gallery)
        ? prod.gallery.filter((u) => !isBlockedBlobUrl(u))
        : prod.gallery;
      return { ...prod, imageUrl, gallery };
    });
  }

  return next;
}

export interface StoredMediaMeta {
  id: string;
  url: string;
  filename: string;
  folder: string;
  contentType: string;
  sizeBytes: number;
  createdAt: string;
  uploadedBy: string | null;
}

/**
 * Stores binary image in Neon Postgres with SHA-256 deduplication.
 * Re-uploading an identical photo stores 0 extra bytes and returns its existing URL.
 */
export async function saveMediaFile(params: {
  buffer: Buffer;
  contentType: string;
  filename: string;
  folder: string;
  uploadedBy?: string;
}): Promise<{ id: string; url: string; sizeBytes: number; deduplicated: boolean }> {
  await ensureCmsTables();
  const sql = getSql();
  const sha256 = crypto.createHash("sha256").update(params.buffer).digest("hex");

  const existing = (await sql`
    SELECT id, size_bytes FROM cms_media WHERE sha256 = ${sha256} LIMIT 1
  `) as { id: string; size_bytes: number }[];

  if (existing.length > 0) {
    return {
      id: existing[0].id,
      url: `/api/media/${existing[0].id}`,
      sizeBytes: Number(existing[0].size_bytes),
      deduplicated: true,
    };
  }

  const id = `m_${sha256.slice(0, 16)}`;
  const base64 = params.buffer.toString("base64");
  const sizeBytes = params.buffer.length;

  await sql`
    INSERT INTO cms_media (id, sha256, filename, folder, content_type, size_bytes, data, uploaded_by)
    VALUES (
      ${id},
      ${sha256},
      ${params.filename.slice(0, 120)},
      ${params.folder.slice(0, 48)},
      ${params.contentType},
      ${sizeBytes},
      decode(${base64}, 'base64'),
      ${params.uploadedBy ?? null}
    )
    ON CONFLICT (sha256) DO NOTHING
  `;

  return {
    id,
    url: `/api/media/${id}`,
    sizeBytes,
    deduplicated: false,
  };
}

export async function getMediaFile(id: string): Promise<{
  id: string;
  sha256: string;
  contentType: string;
  sizeBytes: number;
  buffer: Buffer;
} | null> {
  if (!hasDatabaseUrl()) return null;
  await ensureCmsTables();
  const sql = getSql();

  const rows = (await sql`
    SELECT id, sha256, content_type, size_bytes, encode(data, 'base64') AS data_b64
    FROM cms_media
    WHERE id = ${id}
    LIMIT 1
  `) as {
    id: string;
    sha256: string;
    content_type: string;
    size_bytes: number;
    data_b64: string;
  }[];

  if (rows.length === 0) return null;
  const row = rows[0];
  return {
    id: row.id,
    sha256: row.sha256,
    contentType: row.content_type,
    sizeBytes: Number(row.size_bytes),
    buffer: Buffer.from(row.data_b64, "base64"),
  };
}

export async function listMediaFiles(): Promise<{
  items: StoredMediaMeta[];
  totalFiles: number;
  totalBytes: number;
  quotaBytes: number;
}> {
  if (!hasDatabaseUrl()) {
    return { items: [], totalFiles: 0, totalBytes: 0, quotaBytes: MEDIA_QUOTA_BYTES };
  }
  await ensureCmsTables();
  const sql = getSql();

  const rows = (await sql`
    SELECT id, filename, folder, content_type, size_bytes, created_at, uploaded_by
    FROM cms_media
    ORDER BY created_at DESC
    LIMIT 300
  `) as {
    id: string;
    filename: string;
    folder: string;
    content_type: string;
    size_bytes: number;
    created_at: string;
    uploaded_by: string | null;
  }[];

  const stats = (await sql`
    SELECT COUNT(*)::int AS cnt, COALESCE(SUM(size_bytes), 0)::bigint AS total
    FROM cms_media
  `) as { cnt: number; total: string | number }[];

  return {
    items: rows.map((r) => ({
      id: r.id,
      url: `/api/media/${r.id}`,
      filename: r.filename,
      folder: r.folder,
      contentType: r.content_type,
      sizeBytes: Number(r.size_bytes),
      createdAt: new Date(r.created_at).toISOString(),
      uploadedBy: r.uploaded_by,
    })),
    totalFiles: Number(stats[0]?.cnt ?? 0),
    totalBytes: Number(stats[0]?.total ?? 0),
    quotaBytes: MEDIA_QUOTA_BYTES,
  };
}

export function collectUsedMediaIds(cfg: Partial<SiteConfig> | null): Set<string> {
  const used = new Set<string>();
  if (!cfg) return used;
  const serialized = JSON.stringify(cfg);
  const matches = serialized.matchAll(/\/api\/media\/(m_[a-f0-9]+)/g);
  for (const m of matches) {
    used.add(m[1]);
  }
  return used;
}

export async function deleteMediaById(id: string): Promise<boolean> {
  await ensureCmsTables();
  const sql = getSql();
  const rows = (await sql`
    DELETE FROM cms_media WHERE id = ${id} RETURNING id
  `) as { id: string }[];
  return rows.length > 0;
}

export async function deleteOrphanMedia(): Promise<{
  deletedCount: number;
  freedBytes: number;
}> {
  await ensureCmsTables();
  const sql = getSql();
  const current = await readCloudCmsConfig();
  const usedIds = Array.from(collectUsedMediaIds(current));

  const all = (await sql`
    SELECT id, size_bytes FROM cms_media
  `) as { id: string; size_bytes: number }[];

  const usedSet = new Set(usedIds);
  const orphans = all.filter((row) => !usedSet.has(row.id));
  if (orphans.length === 0) {
    return { deletedCount: 0, freedBytes: 0 };
  }

  let freedBytes = 0;
  for (const o of orphans) {
    await sql`DELETE FROM cms_media WHERE id = ${o.id}`;
    freedBytes += Number(o.size_bytes);
  }
  return { deletedCount: orphans.length, freedBytes };
}

export async function readCloudCmsConfig(): Promise<Partial<SiteConfig> | null> {
  if (!hasDatabaseUrl()) return null;
  await ensureCmsTables();
  const sql = getSql();

  const rows = (await sql`
    SELECT data FROM cms_config WHERE id = 'main' LIMIT 1
  `) as { data: Partial<SiteConfig> }[];

  if (rows.length === 0 || !rows[0]?.data) return null;
  return sanitizeBlockedBlobUrls(rows[0].data);
}

export async function writeCloudCmsConfig(
  config: SiteConfig,
  updatedBy?: string,
  recordHistory = true
): Promise<{ updatedAt: string }> {
  await ensureCmsTables();
  const sql = getSql();
  const sanitized = sanitizeBlockedBlobUrls(config);
  const json = JSON.stringify(sanitized);

  const rows = (await sql`
    INSERT INTO cms_config (id, data, updated_at, updated_by)
    VALUES ('main', ${json}::jsonb, NOW(), ${updatedBy ?? null})
    ON CONFLICT (id)
    DO UPDATE SET
      data = EXCLUDED.data,
      updated_at = NOW(),
      updated_by = EXCLUDED.updated_by
    RETURNING updated_at
  `) as { updated_at: string }[];

  if (recordHistory) {
    try {
      await sql`
        INSERT INTO cms_config_history (data, product_count, collection_count, created_by)
        VALUES (
          ${json}::jsonb,
          ${sanitized.products?.length ?? 0},
          ${sanitized.collections?.length ?? 0},
          ${updatedBy ?? null}
        )
      `;
      await sql`
        DELETE FROM cms_config_history
        WHERE id NOT IN (
          SELECT id FROM cms_config_history
          ORDER BY id DESC
          LIMIT ${MAX_HISTORY_VERSIONS}
        )
      `;
    } catch (histErr) {
      console.error("[cmsDb] history write warning:", histErr);
    }
  }

  return {
    updatedAt: new Date(rows[0]?.updated_at ?? Date.now()).toISOString(),
  };
}

export async function clearCloudCmsConfig(): Promise<void> {
  if (!hasDatabaseUrl()) return;
  await ensureCmsTables();
  const sql = getSql();
  await sql`DELETE FROM cms_config WHERE id = 'main'`;
}

export interface ConfigHistoryEntry {
  id: number;
  productCount: number;
  collectionCount: number;
  createdAt: string;
  createdBy: string | null;
}

export async function listConfigHistory(): Promise<ConfigHistoryEntry[]> {
  if (!hasDatabaseUrl()) return [];
  await ensureCmsTables();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, product_count, collection_count, created_at, created_by
    FROM cms_config_history
    ORDER BY id DESC
    LIMIT ${MAX_HISTORY_VERSIONS}
  `) as {
    id: string | number;
    product_count: number;
    collection_count: number;
    created_at: string;
    created_by: string | null;
  }[];

  return rows.map((r) => ({
    id: Number(r.id),
    productCount: Number(r.product_count),
    collectionCount: Number(r.collection_count),
    createdAt: new Date(r.created_at).toISOString(),
    createdBy: r.created_by,
  }));
}

export async function restoreConfigVersion(
  versionId: number,
  restoredBy?: string
): Promise<SiteConfig | null> {
  await ensureCmsTables();
  const sql = getSql();
  const rows = (await sql`
    SELECT data FROM cms_config_history WHERE id = ${versionId} LIMIT 1
  `) as { data: SiteConfig }[];

  if (rows.length === 0 || !rows[0]?.data) return null;
  const restored = sanitizeBlockedBlobUrls(rows[0].data);
  await writeCloudCmsConfig(restored, restoredBy, true);
  return restored;
}
