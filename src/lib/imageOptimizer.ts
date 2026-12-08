export interface OptimizeImageOptions {
  /** Output width in pixels (default 1000 for 4:3 product cards) */
  targetWidth?: number;
  /** Output height in pixels (default 750 for 4:3 product cards) */
  targetHeight?: number;
  /** Compression quality 0..1 (default 0.8) */
  quality?: number;
  /** Optional cloud folder name inside Vercel Blob (default "products") */
  folder?: string;
  /** Keep original aspect ratio & transparency (for logos/PNGs) */
  preserveTransparency?: boolean;
}

export interface OptimizedImageResult {
  /** Final image URL (Vercel Blob public CDN URL when uploaded via uploadOptimizedImage) */
  url: string;
  /** Alias kept for backwards compatibility */
  dataUrl: string;
  width: number;
  height: number;
  originalSizeKB: number;
  optimizedSizeKB: number;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Không đọc được dữ liệu ảnh."));
    };
    reader.onerror = () => reject(reader.error ?? new Error("Lỗi đọc file ảnh."));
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
  // Prefer object URL first (fast & low memory), fall back to FileReader for older iOS WebViews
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
  // Never rasterize SVG logos
  if (file.type === "image/svg+xml") {
    return { blob: file, mime: "image/svg+xml", width: 0, height: 0 };
  }

  const targetWidth = options.targetWidth ?? 1000;
  const targetHeight = options.targetHeight ?? 750;
  const quality = options.quality ?? 0.8;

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
    // Fit inside target bounds keeping aspect ratio and alpha channel (logos)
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

  const targetRatio = targetWidth / targetHeight;
  const srcRatio = srcW / srcH;

  // Center-crop (cover fit)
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

  // Fill neutral warm ivory background in case source PNG has transparency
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

  // Try WebP first (smaller & sharper), gracefully fall back to JPEG (universal iOS support)
  const webp = await canvasToBlob(canvas, "image/webp", quality);
  if (webp && webp.type === "image/webp" && webp.size > 0) {
    return { blob: webp, mime: "image/webp", width: targetWidth, height: targetHeight };
  }

  const jpeg = await canvasToBlob(canvas, "image/jpeg", quality);
  if (!jpeg || jpeg.size === 0) {
    throw new Error("Không thể nén ảnh JPEG.");
  }
  return { blob: jpeg, mime: "image/jpeg", width: targetWidth, height: targetHeight };
}

/**
 * Uploads a single Blob/File directly to Vercel Blob via /api/admin/upload
 * and returns the permanent public CDN URL.
 */
export async function uploadBlobToCloud(
  blob: Blob,
  fileName: string,
  folder = "products"
): Promise<string> {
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

  let data: { ok?: boolean; url?: string; error?: string } = {};
  try {
    data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
  } catch {
    // non-JSON response (e.g., 413 body too large)
  }

  if (!res.ok || !data.ok || !data.url) {
    if (res.status === 401) {
      throw new Error(
        data.error || "Phiên đăng nhập Admin đã hết hạn. Vui lòng tải lại trang và đăng nhập lại."
      );
    }
    if (res.status === 413) {
      throw new Error("Ảnh quá lớn (>4MB). Vui lòng chọn ảnh nhẹ hơn.");
    }
    throw new Error(
      data.error || `Tải ảnh lên máy chủ thất bại (HTTP ${res.status}).`
    );
  }

  return data.url;
}

/**
 * Converts an inline base64 data:image/... string into a Blob and uploads it
 * to Vercel Blob so the CMS JSON stays tiny (<150KB) and fast.
 */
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
  return uploadBlobToCloud(blob, `migrated-${Date.now()}.${ext}`, folder);
}

/**
 * Crops, compresses, and uploads an admin image straight to Vercel Blob CDN.
 * Falls back to uploading the raw file directly if client canvas decoding fails
 * (as long as it is <= 4MB and a valid web image type).
 */
export async function optimizeAndCropImage(
  file: File,
  options: OptimizeImageOptions = {}
): Promise<OptimizedImageResult> {
  const folder = options.folder ?? "products";
  const originalSizeKB = Math.max(1, Math.round(file.size / 1024));

  let uploadBlob: Blob;
  let width = options.targetWidth ?? 1000;
  let height = options.targetHeight ?? 750;
  let mime = file.type || "image/jpeg";

  try {
    const rendered = await renderOptimizedBlob(file, options);
    uploadBlob = rendered.blob;
    width = rendered.width;
    height = rendered.height;
    mime = rendered.mime;
  } catch (canvasErr) {
    // If client Canvas cannot decode (e.g. exotic format or iOS low memory), upload raw if supported & <= 4MB
    const allowedRaw = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/avif",
      "image/svg+xml",
    ];
    if (allowedRaw.includes((file.type || "").toLowerCase()) && file.size <= 4 * 1024 * 1024) {
      uploadBlob = file;
      width = 0;
      height = 0;
    } else {
      const msg =
        canvasErr instanceof Error
          ? canvasErr.message
          : "Không thể xử lý định dạng ảnh này.";
      throw new Error(
        `${msg} Vui lòng chọn ảnh JPG, PNG hoặc WebP (trên iPhone nếu là HEIC, hãy chụp màn hình hoặc đổi định dạng ảnh).`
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
  const cloudUrl = await uploadBlobToCloud(
    uploadBlob,
    `${baseName}.${ext}`,
    folder
  );

  return {
    url: cloudUrl,
    dataUrl: cloudUrl,
    width,
    height,
    originalSizeKB,
    optimizedSizeKB: Math.max(1, Math.round(uploadBlob.size / 1024)),
  };
}
