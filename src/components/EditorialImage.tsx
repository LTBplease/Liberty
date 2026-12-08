import { useEffect, useState } from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  priority = false,
}: EditorialImageProps) {
  const resolvedSrc = resolveAssetUrl(src, import.meta.env.BASE_URL || '/');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#10291D] via-[#101010] to-[#263D30] px-6 py-10 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="24"
          viewBox="0 0 48 24"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-[#B49A67]"
        >
          <path
            d="M4 17H44M10 17C10 13.5 13.5 9 19 8.5L26 6C30 5.5 34.5 7.5 38 11.5L42 13.5V17"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="13" cy="17" r="3" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="35" cy="17" r="3" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#F3EFE4]">
          Destiny Classic Archive
        </span>
        <span className="mt-1 max-w-xs text-xs text-[#D8D0BF]/80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
