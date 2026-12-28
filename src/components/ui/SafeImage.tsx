import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import HouseArt from './HouseArt';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  /** Extra classes for the wrapper that holds the skeleton + image. */
  wrapperClassName?: string;
  /** Seeds the illustrated fallback, so a listing always gets the same picture. */
  fallbackLabel?: string;
  /** Replaces the illustration, e.g. with initials for portraits. */
  fallback?: ReactNode;
  loading?: 'lazy' | 'eager';
}

type Status = 'loading' | 'loaded' | 'error';

/**
 * An <img> that never leaves a broken icon on the page.
 *
 * Listing photos come from third-party URLs that expire, so the image
 * fades in over a shimmer placeholder and degrades to an
 * illustration if it fails to load.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackLabel,
  fallback,
  loading = 'lazy',
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<Status>(src ? 'loading' : 'error');

  useEffect(() => {
    setStatus(src ? 'loading' : 'error');
  }, [src]);

  // A cached image can finish decoding before React attaches onLoad, so the
  // event never fires and the image would stay faded out forever. Check the
  // element's own state once it is in the DOM.
  useLayoutEffect(() => {
    const node = imgRef.current;
    if (!node || !node.complete) return;
    setStatus(node.naturalWidth > 0 ? 'loaded' : 'error');
  }, [src, status]);

  return (
    <div className={`relative overflow-hidden bg-surface-container ${wrapperClassName}`}>
      {status === 'loading' && <div className="absolute inset-0 skeleton" aria-hidden="true" />}

      {status === 'error' ? (
        (fallback ?? <HouseArt seed={fallbackLabel} className="absolute inset-0 w-full h-full" />)
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`${className} transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
