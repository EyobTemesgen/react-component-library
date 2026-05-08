import React from 'react';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeSize    = 'sm' | 'md';

export interface BadgeProps {
  /** Text label */
  children: React.ReactNode;
  /** Colour variant */
  variant?: BadgeVariant;
  /** Size */
  size?: BadgeSize;
  /** Prepend a coloured dot */
  dot?: boolean;
}

const STYLES: Record<BadgeVariant, { bg: string; color: string; dot: string }> = {
  default: { bg: '#f3f4f6', color: '#374151',  dot: '#9ca3af' },
  success: { bg: '#dcfce7', color: '#15803d',  dot: '#16a34a' },
  warning: { bg: '#fef3c7', color: '#92400e',  dot: '#d97706' },
  danger:  { bg: '#fee2e2', color: '#991b1b',  dot: '#dc2626' },
  info:    { bg: '#e0e7ff', color: '#3730a3',  dot: '#4f46e5' },
};

/** Small status label for categorizing or flagging content. */
export function Badge({ children, variant = 'default', size = 'md', dot }: BadgeProps) {
  const s = STYLES[variant];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        background: s.bg,
        color: s.color,
        padding: size === 'sm' ? '2px 7px' : '3px 10px',
        borderRadius: 999,
        fontSize: size === 'sm' ? 11 : 12,
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {dot && (
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
      )}
      {children}
    </span>
  );
}
