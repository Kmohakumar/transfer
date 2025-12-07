import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

export const Logo: React.FC<LogoProps> = ({ className, color = 'currentColor' }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 0L40 20L20 40L0 20L20 0Z" fill={color} fillOpacity="0.1"/>
        <path d="M20 8V32" stroke={color} strokeWidth="2" strokeLinecap="square"/>
        <path d="M8 20H32" stroke={color} strokeWidth="2" strokeLinecap="square"/>
        <rect x="14" y="14" width="12" height="12" stroke={color} strokeWidth="2"/>
      </svg>
      <span style={{ 
        fontFamily: 'var(--font-serif)', 
        fontSize: '1.25rem', 
        fontWeight: 600,
        color: color,
        letterSpacing: '-0.02em'
      }}>
        Transform <span style={{ fontWeight: 400 }}>Interiors</span>
      </span>
    </div>
  );
};
