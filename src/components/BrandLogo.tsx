import React from 'react';
import { Link } from 'react-router-dom';
import brandLogoDarkImg from '../images/brand-logo.png';
import brandLogoLightImg from '../images/brand-logo-light.png';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  onNavigate?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  onNavigate,
}) => {
  const isLight = variant === 'light';
  const imgHeight = size === 'sm' ? 'h-9 sm:h-10' : 'h-11 sm:h-12';

  return (
    <Link
      to="/"
      onClick={onNavigate}
      className="group inline-flex items-center rounded-lg transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      aria-label="Science Gallery Hub Home"
    >
      <img
        src={isLight ? brandLogoLightImg : brandLogoDarkImg}
        alt="Science Gallery Hub"
        className={`${imgHeight} w-auto object-contain`}
      />
    </Link>
  );
};
