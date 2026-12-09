import { NextRequest, NextResponse } from "next/server";
import { getMediaFile } from "@/lib/cmsDb";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || !/^m_[a-f0-9]{16}$/.test(id)) {
    return new NextResponse("Invalid media ID", { status: 400 });
  }

  try {
    const file = await getMediaFile(id);
    if (!file) {
      return new NextResponse("Not found", { status: 404 });
    }

    const etag = `"${file.sha256}"`;
    const ifNoneMatch = req.headers.get("if-none-match");
    if (ifNoneMatch === etag) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: etag,
          "Cache-Control":
            "public, max-age=31536000, s-maxage=31536000, immutable",
          "CDN-Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    const body = new Uint8Array(file.buffer);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": file.contentType,
        "Content-Length": String(file.sizeBytes),
        ETag: etag,
        // Cached permanently on Vercel global edge CDN + browser (content-addressed by SHA-256!)
        "Cache-Control":
          "public, max-age=31536000, s-maxage=31536000, immutable",
        "CDN-Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("[api/media] GET error:", err);
    return new NextResponse("Failed to load image", { status: 500 });
  }
}
