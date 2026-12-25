import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: 'top' | 'center';
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  objectPosition = 'center',
  loading = 'eager',
  fetchPriority = 'auto',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  const hasCustomObjectPosition = /\bobject-\[/.test(className);
  const posClass = hasCustomObjectPosition
    ? ''
    : objectPosition === 'top'
      ? 'object-top'
      : 'object-center';

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container px-4 text-center ${containerClassName}`}
      >
        <ImageOff className="h-5 w-5 text-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-headline text-base italic text-on-surface">
          {fallbackLabel ?? 'Aman Sandhu Couture'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-container ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => setHasError(true)}
        className={`block h-full w-full object-cover ${posClass} ${className}`}
      />
    </div>
  );
}
