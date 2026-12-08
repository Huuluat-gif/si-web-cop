export interface OptimizeImageOptions {
  /** Output width in pixels (default 1000 for 4:3 product cards) */
  targetWidth?: number;
  /** Output height in pixels (default 750 for 4:3 product cards) */
  targetHeight?: number;
  /** JPEG quality 0..1 (default 0.8) */
  quality?: number;
}

export interface OptimizedImageResult {
  dataUrl: string;
  width: number;
  height: number;
  originalSizeKB: number;
  optimizedSizeKB: number;
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

/**
 * Automatically center-crops (object-cover) and compresses an uploaded image
 * to the exact target aspect ratio and dimensions so product/collection cards
 * always look sharp, uniform, and lightweight in storage.
 */
export async function optimizeAndCropImage(
  file: File,
  options: OptimizeImageOptions = {}
): Promise<OptimizedImageResult> {
  const targetWidth = options.targetWidth ?? 800;
  const targetHeight = options.targetHeight ?? 600;
  const quality = options.quality ?? 0.78;

  const img = await loadImageFromFile(file);
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  const targetRatio = targetWidth / targetHeight;
  const srcRatio = srcW / srcH;

  // Calculate center-crop source rectangle (cover fit)
  let cropW = srcW;
  let cropH = srcH;
  let cropX = 0;
  let cropY = 0;

  if (srcRatio > targetRatio) {
    // Source is wider than target -> crop left & right
    cropW = Math.round(srcH * targetRatio);
    cropX = Math.round((srcW - cropW) / 2);
  } else if (srcRatio < targetRatio) {
    // Source is taller than target -> crop top & bottom
    cropH = Math.round(srcW / targetRatio);
    cropY = Math.round((srcH - cropH) / 2);
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Trình duyệt không hỗ trợ Canvas 2D.");
  }

  // Fill neutral warm background in case source PNG has transparency
  ctx.fillStyle = "#FAF9F6";
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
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

  const webpDataUrl = canvas.toDataURL("image/webp", quality);
  const dataUrl = webpDataUrl.startsWith("data:image/webp")
    ? webpDataUrl
    : canvas.toDataURL("image/jpeg", quality);
  const optimizedBytes = Math.round((dataUrl.length * 3) / 4);

  return {
    dataUrl,
    width: targetWidth,
    height: targetHeight,
    originalSizeKB: Math.max(1, Math.round(file.size / 1024)),
    optimizedSizeKB: Math.max(1, Math.round(optimizedBytes / 1024)),
  };
}
