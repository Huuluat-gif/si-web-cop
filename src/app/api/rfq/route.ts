import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { CMS_BLOB_PATH, readCloudCmsConfig } from "@/lib/cmsCloud";
import { DEFAULT_SITE_CONFIG } from "@/data/defaults";
import { RfqInquiry, SiteConfig } from "@/types/site";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.VERCEL) {
    return NextResponse.json({ ok: true, persisted: false }, { status: 200 });
  }

  try {
    const body = (await req.json()) as { inquiry?: RfqInquiry };
    const inquiry = body?.inquiry;
    if (
      !inquiry ||
      typeof inquiry.id !== "string" ||
      typeof inquiry.buyerName !== "string" ||
      typeof inquiry.email !== "string"
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid RFQ payload." },
        { status: 400 }
      );
    }

    const existing = await readCloudCmsConfig();
    const base: SiteConfig = {
      ...DEFAULT_SITE_CONFIG,
      ...existing,
      theme: { ...DEFAULT_SITE_CONFIG.theme, ...existing?.theme },
      brand: {
        ...DEFAULT_SITE_CONFIG.brand,
        ...existing?.brand,
        socials: {
          ...DEFAULT_SITE_CONFIG.brand.socials,
          ...existing?.brand?.socials,
        },
      },
      about: { ...DEFAULT_SITE_CONFIG.about, ...existing?.about },
      sections: { ...DEFAULT_SITE_CONFIG.sections, ...existing?.sections },
      collections: existing?.collections ?? DEFAULT_SITE_CONFIG.collections,
      products: existing?.products ?? DEFAULT_SITE_CONFIG.products,
      inquiries: [
        inquiry,
        ...(existing?.inquiries ?? DEFAULT_SITE_CONFIG.inquiries).filter(
          (item) => item.id !== inquiry.id
        ),
      ],
    };

    await put(CMS_BLOB_PATH, JSON.stringify(base), {
      access: "public",
      contentType: "application/json; charset=utf-8",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0,
    });

    return NextResponse.json({ ok: true, persisted: true }, { status: 200 });
  } catch (err) {
    console.error("[api/rfq] POST failed:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to persist RFQ." },
      { status: 500 }
    );
  }
}
