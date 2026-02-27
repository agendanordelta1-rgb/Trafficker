import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 500 140" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        <linearGradient id="gold-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a6d3b" />
          <stop offset="20%" stopColor="#c5a368" />
          <stop offset="40%" stopColor="#fef1d1" />
          <stop offset="60%" stopColor="#c5a368" />
          <stop offset="80%" stopColor="#d1bea8" />
          <stop offset="100%" stopColor="#8a6d3b" />
        </linearGradient>
      </defs>

      <g transform="translate(250, 60)">
        <text 
          y="0" 
          fill="url(#gold-shine)" 
          fontFamily="'Playfair Display', serif" 
          fontSize="28" 
          textAnchor="middle" 
          letterSpacing="8"
          style={{ textTransform: 'uppercase', fontWeight: 400 }}
        >
          Dra. Cintia Burgos
        </text>
        <text 
          y="32" 
          fill="url(#gold-shine)" 
          fontFamily="sans-serif" 
          fontSize="10" 
          textAnchor="middle" 
          letterSpacing="14" 
          fontWeight="600"
          style={{ textTransform: 'uppercase' }}
        >
          Medicina Estetica
        </text>
        
        {/* Decorative Line */}
        <line 
          x1="-90" y1="55" x2="90" y2="55" 
          stroke="url(#gold-shine)" 
          strokeWidth="1" 
          opacity="0.6"
        />
      </g>
    </svg>
  );
};
