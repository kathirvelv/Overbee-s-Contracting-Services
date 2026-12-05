import React from 'react';

export function BrandLogo({ compact = false, light = false }) {
  return (
    <span className="brand-lockup">
      <svg
        className="brand-mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="10" fill={light ? '#0F223D' : '#1B365D'} />
        <rect
          x="5"
          y="5"
          width="54"
          height="54"
          rx="7"
          stroke="#D97706"
          strokeWidth="2.2"
          strokeOpacity="0.9"
        />
        <path d="M14 42L24 22H33L23 42H14Z" fill="#FFFFFF" />
        <path d="M27 42L37 22H46L36 42H27Z" fill="#D97706" />
        <rect x="13" y="45" width="38" height="4" rx="1.5" fill="#D97706" />
        <circle cx="48" cy="18" r="3" fill="#D97706" />
      </svg>
      <span className="brand-text">
        <span
          className="brand-title"
          style={light ? { color: '#FFFFFF' } : undefined}
        >
          Overbee&apos;s Contracting Services
        </span>
        {!compact && (
          <span className="brand-subtitle">
            Clayton &amp; Johnston County Civil Earthwork
          </span>
        )}
      </span>
    </span>
  );
}
