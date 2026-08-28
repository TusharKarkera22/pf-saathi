import React from 'react';

/**
 * Authentic Official Employees' Provident Fund Organisation (EPFO) Seal Logo
 * Features:
 * - 16-tooth outer industrial gear in Navy Blue (#010177)
 * - Inner ring with bilingual EPFO identity (कर्मचारी भविष्य निधि संगठन / EMPLOYEES' PROVIDENT FUND ORGANISATION)
 * - Central sunburst of social security, caring hand, and social protection shield
 */
export function EpfoLogo({ size = 42, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: size, height: size, flexShrink: 0, display: 'block' }}
      aria-label="Employees' Provident Fund Organisation (EPFO) Official Logo"
    >
      <defs>
        {/* Navy base gradient */}
        <radialGradient id="epfoNavyGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a3266" />
          <stop offset="100%" stopColor="#010177" />
        </radialGradient>
        {/* Sun golden gradient */}
        <linearGradient id="epfoSunGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF176" />
          <stop offset="100%" stopColor="#F57F17" />
        </linearGradient>
        {/* Text curve path for top arc */}
        <path id="epfoTopArc" d="M 18,50 A 32,32 0 1,1 82,50" />
        {/* Text curve path for bottom arc */}
        <path id="epfoBottomArc" d="M 82,50 A 32,32 0 0,1 18,50" />
      </defs>

      {/* 1. Outer Industrial Gear Teeth (16 Cog Teeth) */}
      <g fill="#010177">
        {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((angle, i) => (
          <rect
            key={i}
            x="46.5"
            y="2"
            width="7"
            height="7"
            rx="1.5"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </g>

      {/* 2. Outer Circle Rim */}
      <circle cx="50" cy="50" r="45" fill="url(#epfoNavyGrad)" stroke="#F59E0B" strokeWidth="2" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="2 1.5" />

      {/* 3. Ring with Hindi & English Text */}
      <circle cx="50" cy="50" r="33" fill="#FFFFFF" stroke="#010177" strokeWidth="1.5" />

      {/* Top Arc Text: कर्मचारी भविष्य निधि संगठन */}
      <text
        fill="#010177"
        fontSize="5.2"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.4"
      >
        <textPath href="#epfoTopArc" startOffset="50%" textAnchor="middle">
          कर्मचारी भविष्य निधि संगठन
        </textPath>
      </text>

      {/* Bottom Arc Text: EPFO INDIA */}
      <text
        fill="#010177"
        fontSize="4.8"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.8"
      >
        <textPath href="#epfoBottomArc" startOffset="50%" textAnchor="middle">
          EPFO · INDIA · भारत
        </textPath>
      </text>

      {/* 4. Center Golden Sun & Social Security Core */}
      <circle cx="50" cy="50" r="23" fill="#010177" />
      
      {/* Sunburst Rays */}
      <g stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round">
        <line x1="50" y1="31" x2="50" y2="35" />
        <line x1="40" y1="34" x2="42" y2="37.5" />
        <line x1="60" y1="34" x2="58" y2="37.5" />
        <line x1="33" y1="42" x2="37" y2="44" />
        <line x1="67" y1="42" x2="63" y2="44" />
      </g>

      {/* Rising Sun Disc */}
      <circle cx="50" cy="42" r="7" fill="url(#epfoSunGrad)" stroke="#FFFFFF" strokeWidth="0.8" />

      {/* Caring Protecting Hands in Red (#FF0101) and White */}
      <path
        d="M34 60 C36 53 43 51 50 51 C57 51 64 53 66 60 C63 65 57 69 50 70 C43 69 37 65 34 60 Z"
        fill="#FF0101"
      />
      {/* Supporting Palm & Plant of Growth */}
      <path
        d="M40 62 C43 56 47 54 50 54 C53 54 57 56 60 62 C57 66 53 67 50 67 C47 67 43 66 40 62 Z"
        fill="#FFFFFF"
      />
      {/* Sprout of Life / Family */}
      <circle cx="50" cy="58" r="2" fill="#F59E0B" />
      <path d="M50 58 L50 64" stroke="#010177" strokeWidth="1.2" strokeLinecap="round" />

      {/* Decorative Tricolor Dot Accent */}
      <circle cx="50" cy="71" r="1.5" fill="#10B981" />
    </svg>
  );
}

/**
 * National Emblem of India (Ashoka Lion Pillar representation)
 */
export function IndiaEmblem({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: size, height: size, minWidth: size, minHeight: size, flexShrink: 0, display: 'inline-block' }}
      aria-label="National Emblem of India"
    >
      {/* Ashoka Pillar Top Lions Silhouette */}
      <path
        d="M12 2C10.5 2 9 3 9 4.5C9 5.5 9.5 6.2 10.2 6.7C9.2 7.2 8.5 8.2 8.5 9.5C8.5 11 9.5 12.2 11 12.5V14H8V16H16V14H13V12.5C14.5 12.2 15.5 11 15.5 9.5C15.5 8.2 14.8 7.2 13.8 6.7C14.5 6.2 15 5.5 15 4.5C15 3 13.5 2 12 2Z"
        fill="#F59E0B"
      />
      {/* Ashoka Chakra Center */}
      <circle cx="12" cy="18" r="2.5" stroke="#F59E0B" strokeWidth="1" fill="none" />
      <circle cx="12" cy="18" r="0.8" fill="#F59E0B" />
      {/* Base Pedestal */}
      <path d="M6 21H18" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
