
import React from 'react';

interface CatLogoProps {
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

const CatLogo: React.FC<CatLogoProps> = ({ size = 'md', animate = true }) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32',
    lg: 'w-64 h-64'
  };

  return (
    <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className={`${animate ? 'animate-bounce' : ''} drop-shadow-lg`}
      >
        {/* Cat Head */}
        <circle cx="100" cy="110" r="70" fill="#fbcfe8" />
        
        {/* Ears */}
        <path d="M50 60 L30 10 L80 60 Z" fill="#fbcfe8" />
        <path d="M150 60 L170 10 L120 60 Z" fill="#fbcfe8" />
        
        {/* Inner Ears */}
        <path d="M55 55 L45 25 L75 55 Z" fill="#f9a8d4" />
        <path d="M145 55 L155 25 L125 55 Z" fill="#f9a8d4" />

        {/* Eyes */}
        <circle cx="75" cy="100" r="8" fill="#4a044e">
           {animate && <animate attributeName="r" values="8;2;8" dur="3s" repeatCount="indefinite" />}
        </circle>
        <circle cx="125" cy="100" r="8" fill="#4a044e">
           {animate && <animate attributeName="r" values="8;2;8" dur="3s" repeatCount="indefinite" />}
        </circle>

        {/* Nose */}
        <path d="M95 120 L105 120 L100 128 Z" fill="#db2777" />

        {/* Mouth */}
        <path d="M90 135 Q100 145 110 135" stroke="#4a044e" strokeWidth="3" fill="none" strokeLinecap="round" />
        
        {/* Whiskers */}
        <line x1="60" y1="120" x2="30" y2="115" stroke="#4a044e" strokeWidth="2" />
        <line x1="60" y1="130" x2="30" y2="135" stroke="#4a044e" strokeWidth="2" />
        <line x1="140" y1="120" x2="170" y2="115" stroke="#4a044e" strokeWidth="2" />
        <line x1="140" y1="130" x2="170" y2="135" stroke="#4a044e" strokeWidth="2" />
      </svg>
      {animate && (
        <div className="absolute -top-4 -right-4 animate-ping text-pink-500 text-3xl">❤️</div>
      )}
    </div>
  );
};

export default CatLogo;
