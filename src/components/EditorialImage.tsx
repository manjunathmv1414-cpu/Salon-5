import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#39251F] via-[#241713] to-[#4A2D1E] p-6 text-center text-[#F3E7D6] ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <path
            d="M24 6C24 16 16 24 6 24C16 24 24 32 24 42C24 32 32 24 42 24C32 24 24 16 24 6Z"
            stroke="#FFA200"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="24" r="3" fill="#FFA200" />
        </svg>
        <p className="font-editorial text-lg tracking-wide text-[#FFF8EF]">
          {fallbackTitle || 'Aaranya Atelier'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
