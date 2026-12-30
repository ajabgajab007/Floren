import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark' | 'light';
  to?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', to = '/', size = 'md' }) => {
  const textColor = variant === 'light' ? 'text-ivory-50' : 'text-forest-800';
  const strokeColor = variant === 'light' ? '#F7F5F0' : '#1B3B2B';
  const accentColor = variant === 'light' ? '#D4E0D8' : '#5F7A6B';

  const dims = size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-9 w-9' : 'h-7 w-7';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        className={dims}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          stroke={strokeColor}
          strokeOpacity={variant === 'light' ? 0.35 : 0.22}
          strokeWidth="1.25"
        />
        <path
          d="M18 26.5V12.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 21.5C14.2 21.2 11.4 18.6 11.2 14.8C14.8 14.9 17.5 17.6 18 21.5Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M18 19.2C21.6 18.8 24.4 16.3 24.8 12.6C21.2 12.8 18.5 15.5 18 19.2Z"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10.2" r="2.2" fill={strokeColor} />
      </svg>
      <span
        className={`font-serif font-semibold tracking-[0.14em] ${textSize} ${textColor} leading-none`}
      >
        FLORÉN
      </span>
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
};
