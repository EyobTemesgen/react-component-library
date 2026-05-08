import React from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  /** Image URL — falls back to initials if absent or broken */
  src?: string;
  /** Full name — used to derive initials and alt text */
  name?: string;
  /** Size of the avatar */
  size?: AvatarSize;
  /** Show a coloured online/offline status dot */
  status?: 'online' | 'offline' | 'away';
}

const SIZES: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 52, xl: 68 };

const COLORS = ['#4f46e5','#16a34a','#dc2626','#d97706','#7c3aed','#0891b2','#be123c'];

function getInitials(name = ''): string {
  return name.split(' ').map(n => n[0] ?? '').join('').slice(0, 2).toUpperCase() || '?';
}

function getColor(name = ''): string {
  const code = [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return COLORS[code % COLORS.length];
}

const STATUS_COLOR: Record<NonNullable<AvatarProps['status']>, string> = {
  online:  '#16a34a',
  offline: '#9ca3af',
  away:    '#d97706',
};

/** Displays a user avatar with image or generated initials fallback. */
export function Avatar({ src, name, size = 'md', status }: AvatarProps) {
  const [imgError, setImgError] = React.useState(false);
  const px = SIZES[size];
  const showImg = src && !imgError;
  const dotSize = Math.max(8, Math.round(px * 0.24));

  return (
    <div style={{ position: 'relative', display: 'inline-flex', width: px, height: px, flexShrink: 0 }}>
      {showImg ? (
        <img
          src={src} alt={name ?? 'Avatar'}
          onError={() => setImgError(true)}
          style={{ width: px, height: px, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div
          aria-label={name}
          style={{
            width: px, height: px, borderRadius: '50%',
            background: getColor(name),
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: Math.round(px * 0.36),
            fontWeight: 700,
            fontFamily: 'inherit',
            userSelect: 'none',
          }}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span style={{
          position: 'absolute', bottom: 0, right: 0,
          width: dotSize, height: dotSize,
          borderRadius: '50%',
          background: STATUS_COLOR[status],
          border: '2px solid #fff',
        }} />
      )}
    </div>
  );
}
