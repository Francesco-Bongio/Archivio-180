import React from 'react';
import type { JerseySpec } from '../types/darts';

interface JerseyIllustrationProps {
  jersey: JerseySpec;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getContrastText(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#FFFFFF';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? '#171614' : '#FFFFFF';
}

export const JerseyIllustration: React.FC<JerseyIllustrationProps> = React.memo(({
  jersey,
  size = 'md',
  className = '',
}) => {
  const widthClass =
    size === 'sm' ? 'w-16' : size === 'md' ? 'w-28' : 'w-44';
  const clipId = `jersey-clip-${jersey.id.replace(/[^a-zA-Z0-9]/g, '')}-${size}`;
  const textColor = getContrastText(jersey.primaryColor);

  const bodyPath =
    'M56 18 L84 18 C89 28 111 28 116 18 L144 18 L184 54 L164 88 L146 72 L146 182 L54 182 L54 72 L36 88 L16 54 Z';

  return (
    <div className={`${widthClass} shrink-0 select-none ${className}`}>
      <svg
        viewBox="0 0 200 196"
        className={`w-full h-auto block ${size === 'sm' ? '' : 'drop-shadow-sm'}`}
        role="img"
        aria-label={`Maglia da gara: ${jersey.label}`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={bodyPath} />
          </clipPath>
        </defs>

        {/* Base shirt silhouette */}
        <path d={bodyPath} fill={jersey.primaryColor} />

        {/* Pattern graphics clipped to shirt silhouette */}
        <g clipPath={`url(#${clipId})`}>
          {jersey.pattern === 'side-panels' && (
            <>
              <polygon points="16,54 68,18 76,182 16,182" fill={jersey.secondaryColor} />
              <polygon points="184,54 132,18 124,182 184,182" fill={jersey.secondaryColor} />
              <line x1="70" y1="22" x2="77" y2="182" stroke={jersey.accentColor} strokeWidth="2.5" />
              <line x1="130" y1="22" x2="123" y2="182" stroke={jersey.accentColor} strokeWidth="2.5" />
            </>
          )}
          {jersey.pattern === 'diagonal-sash' && (
            <>
              <polygon points="24,160 156,14 186,38 54,188" fill={jersey.secondaryColor} />
              <line x1="22" y1="158" x2="154" y2="12" stroke={jersey.accentColor} strokeWidth="3" />
            </>
          )}
          {jersey.pattern === 'stripes' && (
            <>
              {[66, 86, 106, 126].map((x) => (
                <rect key={x} x={x} y="16" width="8" height="170" fill={jersey.secondaryColor} fillOpacity="0.88" />
              ))}
              <rect x="54" y="164" width="92" height="4" fill={jersey.accentColor} />
            </>
          )}
          {jersey.pattern === 'chevrons' && (
            <>
              <polygon points="48,118 100,82 152,118 152,138 100,102 48,138" fill={jersey.secondaryColor} />
              <polygon points="48,144 100,108 152,144 152,158 100,122 48,158" fill={jersey.accentColor} fillOpacity="0.9" />
            </>
          )}
          {jersey.pattern === 'flames' && (
            <>
              <path
                d="M52 184 Q66 130 78 152 Q92 98 102 138 Q116 108 128 148 Q138 124 148 184 Z"
                fill={jersey.secondaryColor}
              />
              <path
                d="M64 184 Q78 146 92 162 Q104 128 118 160 Q130 144 140 184 Z"
                fill={jersey.accentColor}
                fillOpacity="0.85"
              />
            </>
          )}
          {jersey.pattern === 'tartan' && (
            <>
              <rect x="44" y="88" width="112" height="22" fill={jersey.secondaryColor} fillOpacity="0.65" />
              <rect x="44" y="138" width="112" height="10" fill={jersey.accentColor} fillOpacity="0.7" />
              <rect x="86" y="16" width="18" height="170" fill={jersey.secondaryColor} fillOpacity="0.55" />
              <rect x="112" y="16" width="6" height="170" fill={jersey.accentColor} fillOpacity="0.65" />
            </>
          )}
          {jersey.pattern === 'wings' && (
            <>
              <polygon points="18,62 96,102 88,122 36,92" fill={jersey.secondaryColor} />
              <polygon points="182,62 104,102 112,122 164,92" fill={jersey.secondaryColor} />
              <polygon points="52,140 148,140 148,184 52,184" fill={jersey.secondaryColor} fillOpacity="0.92" />
            </>
          )}
          {jersey.pattern === 'collar-trim' && (
            <>
              <rect x="54" y="168" width="92" height="14" fill={jersey.secondaryColor} />
              <line x1="54" y1="164" x2="146" y2="164" stroke={jersey.accentColor} strokeWidth="2.5" />
            </>
          )}

          {/* Sleeve cuffs */}
          <path d="M16 54 L36 88 L43 81 L24 48 Z" fill={jersey.collarColor} />
          <path d="M184 54 L164 88 L157 81 L176 48 Z" fill={jersey.collarColor} />

          {/* Subtle textile crease lighting */}
          <linearGradient id={`${clipId}-shade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
          </linearGradient>
          <rect width="200" height="196" fill={`url(#${clipId}-shade)`} />
        </g>

        {/* Collar placket */}
        <path
          d="M84 18 C89 28 111 28 116 18 L112 31 L100 44 L88 31 Z"
          fill={jersey.collarColor}
          stroke="#171614"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <line x1="100" y1="43" x2="100" y2="66" stroke={jersey.collarColor} strokeWidth="2.5" />

        {/* Subtle outer stroke */}
        <path d={bodyPath} fill="none" stroke="#171614" strokeOpacity="0.22" strokeWidth="1.2" />

        {/* Monogram mark on chest & nickname text */}
        {size !== 'sm' && jersey.chestMark && (
          <text
            x="126"
            y="78"
            textAnchor="middle"
            fontSize={size === 'lg' ? '12' : '10'}
            fontWeight="700"
            className="font-mono"
            fill={textColor}
            fillOpacity="0.92"
          >
            {jersey.chestMark}
          </text>
        )}
        {size === 'lg' && (
          <text
            x="100"
            y="146"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.08em"
            className="font-sans"
            fill={jersey.pattern === 'flames' || jersey.pattern === 'wings' ? '#FFFFFF' : textColor}
            fillOpacity="0.9"
          >
            {jersey.backText}
          </text>
        )}
      </svg>
    </div>
  );
});
JerseyIllustration.displayName = 'JerseyIllustration';
