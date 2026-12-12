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
        className={`flex flex-col justify-between bg-[#111315] border-t-2 border-t-[#d6a840] p-6 text-[#eae7df] ${className}`}
      >
        <div className="inline-flex h-10 w-10 items-center justify-center border border-[#34393c] bg-[#191c1f] text-[#d6a840]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-2xl font-bold leading-tight">{fallbackTitle}</p>
          {fallbackSubtitle && (
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#a3a7a9]">
              {fallbackSubtitle}
            </p>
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
