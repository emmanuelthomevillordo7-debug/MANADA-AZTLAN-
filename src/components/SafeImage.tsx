import { useState } from 'react';
import { Icon } from './Icon';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function SafeImage({ src, alt, className = '', fallbackIcon = 'forest' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-warning-container via-light-surface-variant to-success-container text-light-on-primary-container ${className}`}
      >
        <Icon name={fallbackIcon} className="text-4xl opacity-80" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
