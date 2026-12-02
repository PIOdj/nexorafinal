import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  categoryLabel?: string;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  categoryLabel,
  className = '',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F1F1EE] text-[#52525B] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 mb-2 stroke-[1.5] text-[#71717A]" />
        <span className="text-xs font-medium tracking-wide uppercase text-[#71717A]">
          {categoryLabel || 'NEXORA'}
        </span>
        <span className="text-sm font-medium text-[#18181B] mt-1 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
