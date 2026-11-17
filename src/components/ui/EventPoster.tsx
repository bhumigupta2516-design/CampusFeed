'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';

export function EventPoster({
  src,
  alt,
  title,
  className = '',
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-violet-700 via-blue-600 to-orange-500 p-6 text-center text-white ${className}`}
      >
        <Calendar className="mb-2 h-8 w-8 opacity-85" />
        <p className="line-clamp-2 font-display text-sm font-semibold">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
