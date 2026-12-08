import React from 'react';

interface VictoryLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const VictoryLogo: React.FC<VictoryLogoProps> = ({
  className = 'w-9 h-9',
  variant = 'dark',
}) => {
  const shieldStroke = variant === 'light' ? '#F8FAFC' : '#0F172A';
  const shieldFill = variant === 'light' ? '#1E293B' : '#0F172A';
  const innerStroke = '#D97706';
  const accentEmerald = '#059669';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Academic Shield */}
      <path
        d="M24 4L40 10.5V22.8C40 33.1 33.1 41.2 24 44.5C14.9 41.2 8 33.1 8 22.8V10.5L24 4Z"
        fill={shieldFill}
        stroke={shieldStroke}
        strokeWidth="1.5"
      />
      {/* Inner Gold Crest Frame */}
      <path
        d="M24 7.5L36.5 12.6V22.5C36.5 31 31 37.7 24 40.6C17 37.7 11.5 31 11.5 22.5V12.6L24 7.5Z"
        stroke={innerStroke}
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      {/* Left & Right Laurel Arcs */}
      <path
        d="M15.5 28.5C14.2 24.8 14.5 20.5 16.5 17.5"
        stroke={innerStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32.5 28.5C33.8 24.8 33.5 20.5 31.5 17.5"
        stroke={innerStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Crisp Geometric 'V' Monogram */}
      <path
        d="M17.5 17L24 31.5L30.5 17"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Emerald Milestone Chevron */}
      <path
        d="M21.2 15.2L24 12.6L26.8 15.2"
        stroke={accentEmerald}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
