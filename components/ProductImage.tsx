'use client';

import { useState } from 'react';

/** <img> normal con fallback elegante si no hay URL o falla la carga. */
export default function ProductImage({
  src,
  alt,
  className = '',
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = !!src && failedSrc !== src;

  if (!showImage) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-white/[0.06] to-white/[0.01] ${className}`}
        aria-label={alt}
        role="img"
      >
        <span className="font-display text-4xl font-bold tracking-tight text-white/10">
          {alt.slice(0, 2).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}
