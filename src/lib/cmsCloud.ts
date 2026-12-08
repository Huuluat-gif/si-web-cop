import { del, get, list, put } from "@vercel/blob";
import { SiteConfig } from "@/types/site";

export const CMS_LEGACY_PATH = "cms/site-config-v1.json";
export const CMS_SNAPSHOT_PREFIX = "cms/snapshot-";
const MAX_SNAPSHOTS_TO_KEEP = 3;

export function hasBlobCredentials(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL);
}

/**
 * Reads the latest CMS config with zero CDN overwrite lag by preferring
 * immutable timestamped snapshots (`cms/snapshot-<ts>.json`), falling back
 * seamlessly to legacy `cms/site-config-v1.json`.
 */
export async function readCloudCmsConfig(): Promise<Partial<SiteConfig> | null> {
  if (!hasBlobCredentials()) return null;
  try {
    const { blobs } = await list({ prefix: CMS_SNAPSHOT_PREFIX });
    if (blobs.length > 0) {
      const sorted = [...blobs].sort(
        (a, b) =>
          new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
      );
      const latest = sorted[0];
      const res = await fetch(latest.url, { cache: "no-store" });
      if (res.ok) {
        const text = await res.text();
        if (text.trim()) {
          return JSON.parse(text) as Partial<SiteConfig>;
        }
      }
    }

    // Fallback to legacy single-file path so existing published data works immediately
    const legacy = await get(CMS_LEGACY_PATH, {
      access: "public",
      useCache: false,
    });
    if (!legacy || legacy.statusCode !== 200 || !legacy.stream) {
      return null;
    }
    const text = await new Response(legacy.stream).text();
    if (!text.trim()) return null;
    return JSON.parse(text) as Partial<SiteConfig>;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.toLowerCase().includes("not found") || msg.includes("404")) {
      return null;
    }
    console.error("[cmsCloud] readCloudCmsConfig error:", err);
    return null;
  }
}

/**
 * Writes a brand-new immutable CMS snapshot so visitors see updates in <1s
 * with zero CDN cache-invalidation delay, while keeping the last 3 snapshots
 * as automatic backups and pruning older ones.
 */
export async function writeCloudCmsConfig(
  config: SiteConfig
): Promise<{ url: string; pathname: string }> {
  const json = JSON.stringify(config);
  const stamp = String(Date.now()).padStart(15, "0");
  const blob = await put(`${CMS_SNAPSHOT_PREFIX}${stamp}.json`, json, {
    access: "public",
    contentType: "application/json; charset=utf-8",
    addRandomSuffix: true,
    cacheControlMaxAge: 60 * 60 * 24,
  });

  // Best-effort prune old snapshots (keep newest MAX_SNAPSHOTS_TO_KEEP as backups)
  try {
    const { blobs } = await list({ prefix: CMS_SNAPSHOT_PREFIX });
    if (blobs.length > MAX_SNAPSHOTS_TO_KEEP) {
      const sorted = [...blobs].sort(
        (a, b) =>
          new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
      );
      const stale = sorted
        .slice(MAX_SNAPSHOTS_TO_KEEP)
        .map((item) => item.url);
      if (stale.length > 0) {
        await del(stale);
      }
    }
  } catch {
    // Non-fatal cleanup error
  }

  return { url: blob.url, pathname: blob.pathname };
}

export async function clearCloudCmsConfig(): Promise<void> {
  if (!hasBlobCredentials()) return;
  try {
    const { blobs } = await list({ prefix: CMS_SNAPSHOT_PREFIX });
    const urls = blobs.map((b) => b.url);
    if (urls.length > 0) {
      await del(urls);
    }
  } catch {
    // ignore
  }
  try {
    await del(CMS_LEGACY_PATH);
  } catch {
    // ignore
  }
}
