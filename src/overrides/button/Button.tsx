import React from 'react';
import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd';

export interface ButtonProps extends AntButtonProps {
  /** Megnum-specific visual tone modifier */
  tone?: 'brand' | 'subtle';
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ tone, className, ...props }, ref) => {
    const toneClass = tone ? `mg-btn-${tone}` : '';
    const mergedClassName = [toneClass, className].filter(Boolean).join(' ') || undefined;

    return <AntButton ref={ref} className={mergedClassName} {...props} />;
  },
);

Button.displayName = 'MegnumButton';
