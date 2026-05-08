import React from 'react';

export interface CardProps {
  /** Card header content */
  header?: React.ReactNode;
  /** Main body content */
  children: React.ReactNode;
  /** Footer content */
  footer?: React.ReactNode;
  /** Remove default padding from the body */
  noPadding?: boolean;
  /** Additional styles on the root element */
  style?: React.CSSProperties;
  /** Click handler — adds hover effect when provided */
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

/** Flexible surface container with optional header, body, and footer slots. */
export function Card({ header, children, footer, noPadding, style, onClick }: CardProps) {
  const isClickable = !!onClick;

  return (
    <div
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      style={{
        background: '#fff',
        borderRadius: 12,
        border: '1px solid #e5e7eb',
        boxShadow: '0 1px 4px rgba(0,0,0,.06)',
        overflow: 'hidden',
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'box-shadow .15s, transform .15s',
        ...style,
      }}
      onMouseEnter={e => isClickable && ((e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,.1)'), (e.currentTarget.style.transform = 'translateY(-1px)'))}
      onMouseLeave={e => isClickable && ((e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,.06)'), (e.currentTarget.style.transform = 'none'))}
    >
      {header && (
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', fontWeight: 600, fontSize: 15, color: '#111827' }}>
          {header}
        </div>
      )}
      <div style={noPadding ? undefined : { padding: '20px' }}>
        {children}
      </div>
      {footer && (
        <div style={{ padding: '12px 20px', borderTop: '1px solid #f3f4f6', background: '#f9fafb', fontSize: 13, color: '#6b7280' }}>
          {footer}
        </div>
      )}
    </div>
  );
}
