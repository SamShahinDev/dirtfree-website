// types/layout.ts
export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
  description?: string;
}

export interface HeaderProps {
  className?: string;
  transparent?: boolean;
  sticky?: boolean;
}

export interface ContainerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean | 'sm' | 'md' | 'lg' | 'xl';
  center?: boolean;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

export interface SectionProps {
  background?: 'white' | 'light' | 'primary' | 'dark' | 'gradient';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  paddingY?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  paddingX?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  fullHeight?: boolean;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
  id?: string;
}

export interface GridProps {
  columns?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: keyof typeof import('../lib/spacing').spacing;
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  className?: string;
  children: React.ReactNode;
}

export interface FlexProps {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
  gap?: keyof typeof import('../lib/spacing').spacing;
  className?: string;
  children: React.ReactNode;
}

export type SpacingSize = keyof typeof import('../lib/spacing').spacing;
export type SectionSpacingSize = keyof typeof import('../lib/spacing').sectionSpacing;