// components/ui/icons/animated-icon.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './icon';
import { AnimatedIconProps } from '@/types/icons';

export const AnimatedIcon: React.FC<AnimatedIconProps & { children: React.ReactNode }> = ({
  animation = 'spin',
  duration = 'normal',
  className,
  children,
  ...props
}) => {
  const animationClasses = {
    spin: {
      slow: 'animate-spin-slow',
      normal: 'animate-spin',
      fast: 'animate-spin-fast'
    },
    pulse: {
      slow: 'animate-pulse-slow',
      normal: 'animate-pulse',
      fast: 'animate-pulse-fast'
    },
    bounce: {
      slow: 'animate-bounce-slow',
      normal: 'animate-bounce',
      fast: 'animate-bounce-fast'
    },
    shake: {
      slow: 'animate-shake-slow',
      normal: 'animate-shake',
      fast: 'animate-shake-fast'
    }
  };

  return (
    <Icon
      className={cn(animationClasses[animation][duration], className)}
      {...props}
    >
      {children}
    </Icon>
  );
};

export default AnimatedIcon;