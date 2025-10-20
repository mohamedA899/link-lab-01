import React from 'react';

export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#4F46E5', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      d="M50 2.5 A 47.5 47.5 0 1 1 2.5 50 A 47.5 47.5 0 0 1 50 2.5"
      fill="none"
      stroke="url(#logoGradient)"
      strokeWidth="5"
    />
    <path
      d="M30,70 L30,30 L50,30 C65,30 65,50 50,50 L30,50"
      fill="none"
      stroke="white"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M70,30 L70,70"
      fill="none"
      stroke="white"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);