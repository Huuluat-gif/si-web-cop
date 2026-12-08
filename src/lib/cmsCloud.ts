import { get } from "@vercel/blob";
import { SiteConfig } from "@/types/site";

export const CMS_BLOB_PATH = "cms/site-config-v1.json";

export function hasBlobCredentials(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL);
}

export async function readCloudCmsConfig(): Promise<Partial<SiteConfig> | null> {
  if (!hasBlobCredentials()) return null;
  try {
    const result = await get(CMS_BLOB_PATH, {
      access: "public",
      useCache: false,
    });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return null;
    }
    const text = await new Response(result.stream).text();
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
