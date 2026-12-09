"use client";

import React, { useEffect, useRef, useState } from "react";

const FALLBACK_BY_COLLECTION: Record<string, string> = {
  "col-sacha-inchi": "/images/prod-sacha-inchi.jpg",
  "col-coconut": "/images/prod-coconut.jpg",
  "col-eco-friendly": "/images/prod-eco-friendly.jpg",
  "col-fruits-vegetables": "/images/prod-fresh-fruits.jpg",
  "col-frozen-fruit-veg": "/images/prod-frozen-fruit.jpg",
  "col-dried-fruit-veg": "/images/prod-dried-fruit.jpg",
  "col-herbs": "/images/prod-herbs.jpg",
  "col-incense-raw": "/images/prod-incense-raw.jpg",
  "col-rattan": "/images/prod-rattan.jpg",
  "col-seaweed": "/images/prod-seaweed.jpg",
  "col-benzoin": "/images/prod-benzoin.jpg",
};

export function getCollectionFallbackImage(collectionId?: string): string {
  if (collectionId && FALLBACK_BY_COLLECTION[collectionId]) {
    return FALLBACK_BY_COLLECTION[collectionId];
  }
  return "/images/prod-coconut.jpg";
}

interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  collectionId?: string;
  fallbackSrc?: string;
  priority?: boolean;
}

/**
 * Lightweight, SSR-hydration-safe image element:
 * - Soft warm ivory backdrop underneath (safe for transparent PNG cutouts)
 * - Checks img.complete on mount so cached/SSR images NEVER stay stuck on skeleton
 * - Automatic 2-step fallback on 404/network error (collection studio photo -> default)
 * - Never hides priority images with opacity-0
 */
export function SafeImage({
  src,
  collectionId,
  fallbackSrc,
  priority = false,
  alt = "",
  className = "",
  onLoad,
  onError,
  ...rest
}: SafeImageProps) {
  const primaryFallback =
    fallbackSrc || getCollectionFallbackImage(collectionId);
  const initialSrc = src?.trim() || primaryFallback;

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    const next = src?.trim() || primaryFallback;
    if (next !== currentSrc) {
      setCurrentSrc(next);
      setLoaded(priority);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, primaryFallback, priority]);

  // Crucial SSR/cache fix: if image already finished decoding before React bound onLoad
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#EFECE4]"
        />
      )}
      <img
        {...rest}
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (currentSrc !== primaryFallback) {
            setCurrentSrc(primaryFallback);
          } else if (currentSrc !== "/images/prod-coconut.jpg") {
            setCurrentSrc("/images/prod-coconut.jpg");
          } else {
            setLoaded(true);
          }
          onError?.(e);
        }}
        className={`relative z-[1] ${className}`}
      />
    </>
  );
}
