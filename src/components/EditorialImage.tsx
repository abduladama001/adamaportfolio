import {useState} from 'react';
import {BookOpen} from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
}

export default function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col justify-between bg-gradient-to-br from-dark-surface via-dark-bg to-[#062e2b] p-6 text-dark-text ${className}`}
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/20 text-teal-dark">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-2xl font-semibold leading-tight">{fallbackTitle}</p>
          {fallbackSubtitle && (
            <p className="mt-1 font-mono text-xs text-dark-text/70">{fallbackSubtitle}</p>
          )}
        </div>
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
