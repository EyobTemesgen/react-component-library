import React from 'react';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';

export interface SpinnerProps {
  /** Size of the spinner */
  size?: SpinnerSize;
  /** Colour — defaults to current indigo */
  color?: string;
  /** Accessible label */
  label?: string;
}

const PX: Record<SpinnerSize, number> = { xs: 14, sm: 20, md: 28, lg: 40 };

/** Animated loading indicator. */
export function Spinner({ size = 'md', color = '#4f46e5', label = 'Loading…' }: SpinnerProps) {
  const px = PX[size];
  const sw = Math.max(2, Math.round(px * 0.14));

  return (
    <>
      <style>{`@keyframes ui-spin { to { transform: rotate(360deg); } }`}</style>
      <svg
        role="status"
        aria-label={label}
        width={px} height={px}
        viewBox="0 0 24 24"
        style={{ animation: 'ui-spin .7s linear infinite', display: 'block', flexShrink: 0 }}
      >
        <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeOpacity=".2" strokeWidth={sw} />
        <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray="20 60" strokeLinecap="round" />
      </svg>
    </>
  );
}
