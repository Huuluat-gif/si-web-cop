export interface OptimizeImageOptions {
  /** Output max width in pixels (default 900 for 4:3 product cards) */
  targetWidth?: number;
  /** Output max height in pixels (default 675 for 4:3 product cards) */
  targetHeight?: number;
  /** Compression quality 0..1 (default 0.78) */
  quality?: number;
  /** Cloud folder tag in media library (default "products") */
  folder?: string;
  /** Keep original aspect ratio & transparency (for logos/PNGs) */
  preserveTransparency?: boolean;
  /** "cover" = center-crop to exact ratio (default); "contain" = keep entire image uncropped */
  fitMode?: "cover" | "contain";
}

export interface OptimizedImageResult {
  /** Permanent CDN-cached image URL (/api/media/m_...) */
  url: string;
  /** Alias kept for backwards compatibility */
  dataUrl: string;
  width: number;
  height: number;
  originalSizeKB: number;
  optimizedSizeKB: number;
  deduplicated?: boolean;
}

export class AdminAuthExpiredError extends Error {
  constructor(
    message = "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại."
  ) {
    super(message);
    this.name = "AdminAuthExpiredError";
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Không đọc được dữ liệu ảnh."));
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error("Lỗi đọc file ảnh."));
    reader.readAsDataURL(file);
  });
}

function loadImageSrc(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      return await loadImageSrc(objectUrl);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    const dataUrl = await readFileAsDataUrl(file);
    return await loadImageSrc(dataUrl);
  }
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mime, quality);
  });
}

async function renderOptimizedBlob(
  file: File,
  options: OptimizeImageOptions = {}
): Promise<{ blob: Blob; mime: string; width: number; height: number }> {
  if (file.type === "image/svg+xml") {
    return { blob: file, mime: "image/svg+xml", width: 0, height: 0 };
  }

  const targetWidth = options.targetWidth ?? 900;
  const targetHeight = options.targetHeight ?? 675;
  const quality = options.quality ?? 0.78;
  const fitMode = options.fitMode ?? "cover";

  const img = await loadImageFromFile(file);
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Trình duyệt không hỗ trợ xử lý ảnh Canvas 2D.");
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (options.preserveTransparency) {
    const scale = Math.min(1, targetWidth / srcW, targetHeight / srcH);
    const outW = Math.max(1, Math.round(srcW * scale));
    const outH = Math.max(1, Math.round(srcH * scale));
    canvas.width = outW;
    canvas.height = outH;
    ctx.drawImage(img, 0, 0, outW, outH);
    const pngBlob = await canvasToBlob(canvas, "image/png", 0.92);
    if (!pngBlob) throw new Error("Không thể nén ảnh PNG.");
    return { blob: pngBlob, mime: "image/png", width: outW, height: outH };
  }

  if (fitMode === "contain") {
    // Keep entire product uncropped inside target aspect box (warm ivory letterbox)
    const scale = Math.min(targetWidth / srcW, targetHeight / srcH);
    const drawW = Math.max(1, Math.round(srcW * scale));
    const drawH = Math.max(1, Math.round(srcH * scale));
    const dx = Math.round((targetWidth - drawW) / 2);
    const dy = Math.round((targetHeight - drawH) / 2);
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    ctx.fillStyle = "#F8F7F3";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, srcW, srcH, dx, dy, drawW, drawH);
  } else {
    // Center-crop (cover fit)
    const targetRatio = targetWidth / targetHeight;
    const srcRatio = srcW / srcH;
    let cropW = srcW;
    let cropH = srcH;
    let cropX = 0;
    let cropY = 0;

    if (srcRatio > targetRatio) {
      cropW = Math.round(srcH * targetRatio);
      cropX = Math.round((srcW - cropW) / 2);
    } else if (srcRatio < targetRatio) {
      cropH = Math.round(srcW / targetRatio);
      cropY = Math.round((srcH - cropH) / 2);
    }

    canvas.width = targetWidth;
    canvas.height = targetHeight;
    ctx.fillStyle = "#FAF9F6";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(
      img,
      cropX,
      cropY,
      cropW,
      cropH,
      0,
      0,
      targetWidth,
      targetHeight
    );
  }

  // Prefer WebP (~35–50% smaller than JPEG at same visual crispness)
  const webp = await canvasToBlob(canvas, "image/webp", quality);
  if (webp && webp.type === "image/webp" && webp.size > 0) {
    return {
      blob: webp,
      mime: "image/webp",
      width: targetWidth,
      height: targetHeight,
    };
  }

  const jpeg = await canvasToBlob(canvas, "image/jpeg", quality);
  if (!jpeg || jpeg.size === 0) {
    throw new Error("Không thể nén ảnh JPEG.");
  }
  return {
    blob: jpeg,
    mime: "image/jpeg",
    width: targetWidth,
    height: targetHeight,
  };
}

/**
 * Uploads a Blob/File to /api/admin/upload (stored in Neon Postgres + served via edge CDN)
 * with 1 automatic retry on transient mobile network glitches.
 */
export async function uploadBlobToCloud(
  blob: Blob,
  fileName: string,
  folder = "products"
): Promise<{ url: string; deduplicated: boolean }> {
  const attempt = async () => {
    const formData = new FormData();
    const safeFile =
      blob instanceof File
        ? blob
        : new File([blob], fileName, { type: blob.type || "image/jpeg" });
    formData.append("file", safeFile);
    formData.append("folder", folder);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
    });

    let data: {
      ok?: boolean;
      url?: string;
      deduplicated?: boolean;
      error?: string;
    } = {};
    try {
      data = (await res.json()) as typeof data;
    } catch {
      // non-JSON response
    }

    if (res.status === 401) {
      throw new AdminAuthExpiredError(
        data.error ||
          "Phiên đăng nhập Admin đã hết hạn. Vui lòng đăng nhập lại."
      );
    }
    if (res.status === 413) {
      throw new Error("Ảnh quá lớn (>4MB). Vui lòng chọn ảnh nhẹ hơn.");
    }
    if (!res.ok || !data.ok || !data.url) {
      throw new Error(
        data.error || `Tải ảnh lên máy chủ thất bại (HTTP ${res.status}).`
      );
    }

    return { url: data.url, deduplicated: Boolean(data.deduplicated) };
  };

  try {
    return await attempt();
  } catch (err) {
    // Do not retry auth or size validation errors
    if (err instanceof AdminAuthExpiredError) throw err;
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("4MB") || msg.includes("không hỗ trợ")) throw err;
    // Wait briefly and retry once for flaky 4G mobile connections
    await new Promise((r) => setTimeout(r, 700));
    return await attempt();
  }
}

export async function uploadDataUrlToCloud(
  dataUrl: string,
  folder = "products"
): Promise<string> {
  if (!dataUrl.startsWith("data:image/")) return dataUrl;
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const ext = blob.type.includes("png")
    ? "png"
    : blob.type.includes("webp")
    ? "webp"
    : blob.type.includes("svg")
    ? "svg"
    : "jpg";
  const res = await uploadBlobToCloud(
    blob,
    `migrated-${Date.now()}.${ext}`,
    folder
  );
  return res.url;
}

/**
 * Crops (or fits), compresses to WebP/JPEG, and uploads directly to Neon Postgres Cloud DB.
 */
export async function optimizeAndCropImage(
  file: File,
  options: OptimizeImageOptions = {}
): Promise<OptimizedImageResult> {
  const folder = options.folder ?? "products";
  const originalSizeKB = Math.max(1, Math.round(file.size / 1024));

  let uploadBlob: Blob;
  let width = options.targetWidth ?? 900;
  let height = options.targetHeight ?? 675;
  let mime = file.type || "image/jpeg";

  try {
    const rendered = await renderOptimizedBlob(file, options);
    uploadBlob = rendered.blob;
    width = rendered.width;
    height = rendered.height;
    mime = rendered.mime;
  } catch (canvasErr) {
    const allowedRaw = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/avif",
      "image/svg+xml",
    ];
    if (
      allowedRaw.includes((file.type || "").toLowerCase()) &&
      file.size <= 4 * 1024 * 1024
    ) {
      uploadBlob = file;
      width = 0;
      height = 0;
    } else {
      const msg =
        canvasErr instanceof Error
          ? canvasErr.message
          : "Không thể xử lý định dạng ảnh này.";
      throw new Error(
        `${msg} Vui lòng chọn ảnh JPG, PNG hoặc WebP (nếu là file HEIC từ iPhone, hãy chọn Định dạng tương thích nhất hoặc chụp màn hình).`
      );
    }
  }

  const ext = mime.includes("webp")
    ? "webp"
    : mime.includes("png")
    ? "png"
    : mime.includes("svg")
    ? "svg"
    : "jpg";
  const baseName = (file.name || "photo").replace(/\.[^/.]+$/, "");
  const uploaded = await uploadBlobToCloud(
    uploadBlob,
    `${baseName}.${ext}`,
    folder
  );

  return {
    url: uploaded.url,
    dataUrl: uploaded.url,
    width,
    height,
    originalSizeKB,
    optimizedSizeKB: Math.max(1, Math.round(uploadBlob.size / 1024)),
    deduplicated: uploaded.deduplicated,
  };
}

/**
 * Formats byte counts cleanly for Admin storage indicators.
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(mb >= 100 ? 1 : 2)} MB`;
}
