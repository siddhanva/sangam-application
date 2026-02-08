import React from 'react';

interface SangamLogoProps {
  className?: string;
  iconOnly?: boolean;
  variant?: 'default' | 'white';
}

export function SangamIcon({ className = '', variant = 'default', style }: { className?: string; variant?: 'default' | 'white'; style?: React.CSSProperties }) {
  const isWhite = variant === 'white';
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Outer circle */}
      <circle
        cx="20"
        cy="20"
        r="17"
        stroke={isWhite ? 'rgba(255,255,255,0.3)' : '#D8B4FE'}
        strokeWidth="1.5"
        fill={isWhite ? 'rgba(255,255,255,0.08)' : '#FAF5FF'}
      />

      {/* Line 1: Center to upper-left (gray) */}
      <line
        x1="20"
        y1="20"
        x2="8"
        y2="12"
        stroke={isWhite ? 'rgba(255,255,255,0.5)' : '#9CA3AF'}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Line 2: Center to lower-LEFT (gray) — NOT lower-right! */}
      <line
        x1="20"
        y1="20"
        x2="13"
        y2="31"
        stroke={isWhite ? 'rgba(255,255,255,0.5)' : '#9CA3AF'}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Line 3: Center to upper-right (blue accent) */}
      <line
        x1="20"
        y1="20"
        x2="31"
        y2="10"
        stroke={isWhite ? '#FFFFFF' : '#3B82F6'}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Center confluence node */}
      <circle
        cx="20"
        cy="20"
        r="2.5"
        fill={isWhite ? '#FFFFFF' : '#3B82F6'}
      />

      {/* Endpoint dots */}
      <circle cx="8" cy="12" r="1.5" fill={isWhite ? 'rgba(255,255,255,0.5)' : '#9CA3AF'} />
      <circle cx="13" cy="31" r="1.5" fill={isWhite ? 'rgba(255,255,255,0.5)' : '#9CA3AF'} />
      <circle cx="31" cy="10" r="1.5" fill={isWhite ? '#FFFFFF' : '#3B82F6'} />
    </svg>
  );
}

export default function SangamLogo({ className = '', iconOnly = false, variant = 'default' }: SangamLogoProps) {
  const isWhite = variant === 'white';
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <SangamIcon
        className="h-full w-auto shrink-0"
        variant={variant}
        style={{ aspectRatio: '1/1' }}
      />
      {!iconOnly && (
        <span className={`font-extrabold tracking-tight whitespace-nowrap ${
          isWhite ? 'text-white' : 'text-indigo-500 dark:text-indigo-400'
        }`}>
          Sangam
        </span>
      )}
    </div>
  );
}
