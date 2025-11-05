// components/ui/icons/icon-with-text.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { IconWithTextProps } from '@/types/icons';

export const IconWithText: React.FC<IconWithTextProps> = ({
  icon,
  text,
  position = 'left',
  gap = 'md',
  className
}) => {
  const gapClasses = {
    sm: 'gap-1',
    md: 'gap-2',
    lg: 'gap-3'
  };

  const positionClasses = {
    left: 'flex-row items-center',
    right: 'flex-row-reverse items-center',
    top: 'flex-col items-center',
    bottom: 'flex-col-reverse items-center'
  };

  return (
    <div className={cn(
      'inline-flex',
      positionClasses[position],
      gapClasses[gap],
      className
    )}>
      {icon}
      <span>{text}</span>
    </div>
  );
};

export default IconWithText;