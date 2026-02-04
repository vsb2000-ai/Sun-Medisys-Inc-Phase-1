import React from "react";

interface IconProps {
  className?: string;
}

export const PremiumBuildIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
    {/* Person with hard hat */}
    <ellipse cx="20" cy="52" rx="16" ry="10" />
    <circle cx="20" cy="26" r="12" />
    <path d="M8 22 h24 v6 a12 12 0 0 1 -24 0 v-6z" />
    <rect x="6" y="18" width="28" height="6" rx="3" />
    {/* Gears */}
    <circle cx="46" cy="20" r="8" />
    <circle cx="46" cy="20" r="3" fill="white" />
    <circle cx="54" cy="32" r="5" />
    <circle cx="54" cy="32" r="2" fill="white" />
  </svg>
);

export const CostEffectiveIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
    {/* Shield */}
    <path d="M32 4 L56 14 V32 C56 48 32 60 32 60 C32 60 8 48 8 32 V14 L32 4Z" />
    {/* Checkmark */}
    <path 
      d="M20 32 L28 40 L44 24" 
      stroke="white" 
      strokeWidth="5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const EasyServiceIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
    {/* Head outline */}
    <path d="M32 8 C18 8 12 20 12 30 C12 36 14 40 18 44 L18 48 C18 52 22 56 28 56 L24 56 L24 60 C24 62 26 64 28 64 L28 64 C26 64 24 62 24 60 L24 56" fill="none" stroke="currentColor" strokeWidth="4"/>
    {/* Face */}
    <ellipse cx="32" cy="32" rx="14" ry="16" fill="none" stroke="currentColor" strokeWidth="4"/>
    {/* Headset band */}
    <path d="M14 28 C14 16 22 8 32 8 C42 8 50 16 50 28" fill="none" stroke="currentColor" strokeWidth="4"/>
    {/* Ear pieces */}
    <rect x="8" y="26" width="8" height="14" rx="4" />
    <rect x="48" y="26" width="8" height="14" rx="4" />
    {/* Microphone */}
    <path d="M12 40 L12 48 C12 52 16 56 22 56 L26 56" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="26" cy="56" r="4" />
    {/* Eyes */}
    <circle cx="26" cy="30" r="2" />
    <circle cx="38" cy="30" r="2" />
  </svg>
);

export const GlobalShippingIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
    {/* Truck body */}
    <rect x="4" y="20" width="36" height="24" rx="2" />
    {/* Truck cab */}
    <path d="M40 28 L40 44 L56 44 L56 36 L50 28 L40 28 Z" />
    {/* Windows */}
    <rect x="42" y="30" width="6" height="8" rx="1" fill="white" opacity="0.3" />
    {/* Wheels */}
    <circle cx="16" cy="48" r="6" />
    <circle cx="16" cy="48" r="3" fill="white" />
    <circle cx="48" cy="48" r="6" />
    <circle cx="48" cy="48" r="3" fill="white" />
  </svg>
);
