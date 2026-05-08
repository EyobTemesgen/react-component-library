import React, { forwardRef, ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Shows a spinner and disables the button */
  loading?: boolean;
  /** Icon placed before the label */
  leftIcon?: React.ReactNode;
  /** Icon placed after the label */
  rightIcon?: React.ReactNode;
  /** Stretches the button to full container width */
  fullWidth?: boolean;
}

const VARIANTS: Record<ButtonVariant, React.CSSProperties> = {
  primary:   { background: '#4f46e5', color: '#fff', border: '1px solid #4f46e5' },
  secondary: { background: '#fff',    color: '#4f46e5', border: '1px solid #4f46e5' },
  ghost:     { background: 'transparent', color: '#4b5563', border: '1px solid #e5e7eb' },
  danger:    { background: '#dc2626', color: '#fff', border: '1px solid #dc2626' },
};

const SIZES: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '6px 12px',  fontSize: 12, height: 32, borderRadius: 6  },
  md: { padding: '8px 18px',  fontSize: 14, height: 38, borderRadius: 8  },
  lg: { padding: '11px 24px', fontSize: 16, height: 46, borderRadius: 10 },
};

/**
 * Primary UI button component. Supports multiple variants, sizes,
 * loading state, and icon slots.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, leftIcon, rightIcon, fullWidth, children, disabled, style, ...rest }, ref) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          fontFamily: 'inherit',
          fontWeight: 600,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          opacity: isDisabled ? 0.55 : 1,
          transition: 'all 0.15s',
          width: fullWidth ? '100%' : undefined,
          ...VARIANTS[variant],
          ...SIZES[size],
          ...style,
        }}
        {...rest}
      >
        {loading ? <Spinner size={size} /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = 'Button';

function Spinner({ size }: { size: ButtonSize }) {
  const s = size === 'sm' ? 12 : size === 'md' ? 14 : 16;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" style={{ animation: 'spin .7s linear infinite' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="20 60" strokeLinecap="round" />
    </svg>
  );
}
