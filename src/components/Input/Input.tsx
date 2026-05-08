import React, { forwardRef, InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Label shown above the input */
  label?: string;
  /** Helper text below the input */
  helperText?: string;
  /** Validation error message — turns the border red */
  error?: string;
  /** Icon or element on the left inside the input */
  leftAddon?: React.ReactNode;
  /** Icon or element on the right inside the input */
  rightAddon?: React.ReactNode;
  /** Stretches input to full container width */
  fullWidth?: boolean;
}

/**
 * Accessible text input with label, helper text, error state, and icon slots.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, leftAddon, rightAddon, fullWidth, id, style, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    const hasError = !!error;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: fullWidth ? '100%' : 280 }}>
        {label && (
          <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>
            {label}
          </label>
        )}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {leftAddon && (
            <span style={{ position: 'absolute', left: 10, color: '#9ca3af', fontSize: 16 }}>
              {leftAddon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : helperText ? `${inputId}-hint` : undefined}
            style={{
              width: '100%',
              padding: `8px 12px`,
              paddingLeft: leftAddon  ? 36 : 12,
              paddingRight: rightAddon ? 36 : 12,
              fontSize: 14,
              fontFamily: 'inherit',
              border: `1px solid ${hasError ? '#dc2626' : '#d1d5db'}`,
              borderRadius: 8,
              outline: 'none',
              background: rest.disabled ? '#f9fafb' : '#fff',
              color: '#111827',
              transition: 'border-color .15s, box-shadow .15s',
              ...style,
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = hasError ? '#dc2626' : '#4f46e5';
              e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? '#fee2e2' : '#e0e7ff'}`;
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = hasError ? '#dc2626' : '#d1d5db';
              e.currentTarget.style.boxShadow = 'none';
            }}
            {...rest}
          />
          {rightAddon && (
            <span style={{ position: 'absolute', right: 10, color: '#9ca3af', fontSize: 16 }}>
              {rightAddon}
            </span>
          )}
        </div>
        {hasError && (
          <span id={`${inputId}-error`} role="alert" style={{ fontSize: 12, color: '#dc2626' }}>
            ⚠ {error}
          </span>
        )}
        {!hasError && helperText && (
          <span id={`${inputId}-hint`} style={{ fontSize: 12, color: '#6b7280' }}>
            {helperText}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
