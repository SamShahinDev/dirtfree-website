// components/ui/layout/container.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import type { ContainerProps } from '@/types/layout';

const containerSizeClasses = {
  sm: 'max-w-2xl',      // 672px
  md: 'max-w-4xl',      // 896px
  lg: 'max-w-6xl',      // 1152px
  xl: 'max-w-7xl',      // 1280px
  '2xl': 'max-w-8xl',   // 1408px
  full: 'max-w-full',
} as const;

const containerPaddingClasses = {
  sm: 'px-4',
  md: 'px-6 lg:px-8',
  lg: 'px-6 lg:px-12',
  xl: 'px-8 lg:px-16',
} as const;

export const Container: React.FC<ContainerProps> = ({
  size = 'xl',
  padding = 'md',
  center = true,
  className,
  children,
  as: Component = 'div',
}) => {
  const paddingClass = typeof padding === 'boolean' 
    ? padding ? 'container-padding' : ''
    : containerPaddingClasses[padding] || containerPaddingClasses.md;

  return (
    <Component
      className={cn(
        containerSizeClasses[size],
        center && 'mx-auto',
        paddingClass,
        className
      )}
    >
      {children}
    </Component>
  );
};

// Pre-configured container variants
export const ContainerSmall: React.FC<Omit<ContainerProps, 'size'>> = (props) => (
  <Container size="sm" {...props} />
);

export const ContainerMedium: React.FC<Omit<ContainerProps, 'size'>> = (props) => (
  <Container size="md" {...props} />
);

export const ContainerLarge: React.FC<Omit<ContainerProps, 'size'>> = (props) => (
  <Container size="lg" {...props} />
);

export const ContainerFluid: React.FC<Omit<ContainerProps, 'size' | 'center'>> = (props) => (
  <Container size="full" center={false} {...props} />
);