import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function FoodImage({ src, alt, className = '' }: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EDF6F0] to-[#DCECE1] text-[#166534] p-4 ${className}`}
      >
        <Leaf className="w-7 h-7 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-center line-clamp-2 text-[#16442A]">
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
