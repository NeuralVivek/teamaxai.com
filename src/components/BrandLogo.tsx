import { useState } from 'react';
import { SITE_INFO } from '../data/siteData';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 sm:h-10' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="teamaxHexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <polygon
            points="18,2 32,10 32,26 18,34 4,26 4,10"
            fill="none"
            stroke="url(#teamaxHexGrad)"
            strokeWidth="2.5"
          />
          <path d="M11 13h14v3h-5.5v10h-3V16H11v-3z" fill="url(#teamaxHexGrad)" />
        </svg>
        <span className="font-display tracking-wide">
          TEAMAX<span className="text-cyan-400">AI</span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={SITE_INFO.logoUrl}
      alt="TeamaxAI – Build, Automate, Scale"
      width={220}
      height={56}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${className} w-auto object-contain select-none mix-blend-lighten`}
    />
  );
}
