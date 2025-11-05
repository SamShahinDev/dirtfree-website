// components/ui/icons/custom-icons.tsx
import React from 'react';
import { Icon } from './icon';
import { IconProps } from '@/types/icons';

export const TruckIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Service Truck">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 6h10v4h4l2 3v4h-2c0 1.1-.9 2-2 2s-2-.9-2-2H8c0 1.1-.9 2-2 2s-2-.9-2-2H2v-7c0-1.1.9-2 2-2z"/>
      <circle cx="6" cy="17" r="1"/>
      <circle cx="16" cy="17" r="1"/>
      <rect x="6" y="8" width="2" height="2"/>
      <rect x="10" y="8" width="2" height="2"/>
    </svg>
  </Icon>
);

export const CarpetIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Carpet">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" fill="currentColor" opacity="0.3"/>
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <path d="M6 8h12M6 12h8M6 16h10" stroke="currentColor" strokeWidth="1" opacity="0.7"/>
    </svg>
  </Icon>
);

export const WaterDropIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Water Drop">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c-4 4-8 8-8 12a8 8 0 1 0 16 0c0-4-4-8-8-12z"/>
      <path d="M8 14a4 4 0 0 1 8 0" fill="none" stroke="white" strokeWidth="1.5" opacity="0.3"/>
    </svg>
  </Icon>
);

export const VacuumIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Vacuum Cleaner">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="8" cy="12" rx="6" ry="4"/>
      <path d="M14 12h6l2 4h-6z"/>
      <circle cx="6" cy="16" r="2"/>
      <circle cx="18" cy="16" r="2"/>
      <path d="M8 8v4" stroke="white" strokeWidth="1.5"/>
    </svg>
  </Icon>
);

export const ShieldCheckIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Quality Guarantee">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  </Icon>
);

export const ClockIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Schedule">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12,6 12,12 16,14"/>
    </svg>
  </Icon>
);

export const StarIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Rating Star">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  </Icon>
);

export const PhoneIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Phone">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  </Icon>
);

export const MapPinIcon: React.FC<IconProps> = (props) => (
  <Icon {...props} aria-label="Location">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  </Icon>
);