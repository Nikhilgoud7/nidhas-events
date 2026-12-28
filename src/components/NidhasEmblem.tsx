import React from 'react';

export interface NidhasEmblemProps {
  /** Pixel size or CSS width/height class override */
  size?: number;
  className?: string;
  /**
   * Optional exported official SVG/PNG path from NIDHAS_Profile.pdf
   * (e.g., "/nidhas-emblem-official.svg" or "/nidhas-emblem-official.png").
   * When omitted, renders the exact faithfully recreated geometric lotus emblem.
   */
  src?: string;
  alt?: string;
  decorative?: boolean;
}

/**
 * Primary NIDHAS Events circular gold lotus emblem.
 * Mirrors page 1 & page 5 of NIDHAS_Profile.pdf:
 * - Outer solid burnished gold ring
 * - Inner concentric dotted gold ring
 * - Centered top gold bindi dot
 * - Five symmetrical translucent gold-filled lotus petals
 * - Curved cradle arc beneath the lotus base
 */
export const NidhasEmblem: React.FC<NidhasEmblemProps> = ({
  size = 48,
  className = '',
  src,
  alt = 'NIDHAS Events gold lotus emblem',
  decorative = false,
}) => {
  if (src) {
    return (
      <img
        src={src}
        alt={decorative ? '' : alt}
        aria-hidden={decorative ? true : undefined}
        width={size}
        height={size}
        className={`block shrink-0 object-contain ${className}`}
      />
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={`block shrink-0 ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : alt}
      aria-hidden={decorative ? true : undefined}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer solid burnished gold ring */}
        <circle cx="120" cy="120" r="106" stroke="#B59449" strokeWidth="5.8" />
        {/* Inner concentric dotted gold ring */}
        <circle
          cx="120"
          cy="120"
          r="92"
          stroke="#B59449"
          strokeWidth="2.8"
          strokeDasharray="1.2 9.2"
        />
        {/* Centered top dot */}
        <circle cx="120" cy="41.5" r="5.2" fill="#B59449" />

        {/* Outer left petal */}
        <path
          d="M 120 140 C 86 142 54 128 38 102 C 68 96 98 112 120 140 Z"
          fill="#B59449"
          fillOpacity="0.18"
          stroke="#B59449"
          strokeWidth="3.8"
        />
        {/* Outer right petal */}
        <path
          d="M 120 140 C 154 142 186 128 202 102 C 172 96 142 112 120 140 Z"
          fill="#B59449"
          fillOpacity="0.18"
          stroke="#B59449"
          strokeWidth="3.8"
        />
        {/* Inner left petal */}
        <path
          d="M 120 140 C 90 124 72 100 66 72 C 92 78 112 104 120 140 Z"
          fill="#B59449"
          fillOpacity="0.22"
          stroke="#B59449"
          strokeWidth="3.8"
        />
        {/* Inner right petal */}
        <path
          d="M 120 140 C 150 124 168 100 174 72 C 148 78 128 104 120 140 Z"
          fill="#B59449"
          fillOpacity="0.22"
          stroke="#B59449"
          strokeWidth="3.8"
        />
        {/* Center upright petal */}
        <path
          d="M 120 140 C 98 112 98 82 120 53 C 142 82 142 112 120 140 Z"
          fill="#B59449"
          fillOpacity="0.26"
          stroke="#B59449"
          strokeWidth="3.8"
        />

        {/* Curved cradle arc beneath lotus */}
        <path d="M 68 160 Q 120 178 172 160" stroke="#B59449" strokeWidth="4.2" />
      </g>
    </svg>
  );
};
