// components/ui/icons/icon.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { IconProps } from '@/types/icons';

export const Icon: React.FC<IconProps & { children: React.ReactNode }> = ({ 
  size = 'md', 
  color = 'currentColor', 
  className,
  children,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden = !ariaLabel,
  ...props
}) => {
  const sizeMap = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48
  };
  
  const iconSize = typeof size === 'string' ? sizeMap[size] : size;
  
  return (
    <span 
      className={cn("inline-flex items-center justify-center shrink-0", className)}
      style={{ width: iconSize, height: iconSize, color }}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      role={ariaLabel ? 'img' : undefined}
      {...props}
    >
      {React.cloneElement(children as React.ReactElement, {
        width: iconSize,
        height: iconSize,
        className: 'w-full h-full'
      })}
    </span>
  );
};

export default Icon;