// types/button.ts
export interface ButtonState {
  default: string;
  hover: string;
  active: string;
  disabled: string;
  loading: string;
}

export interface IconButtonProps extends ButtonProps {
  icon: React.ReactNode;
  'aria-label': string;
  tooltip?: string;
}

export interface CTAButtonProps extends ButtonProps {
  trackingId?: string;
  source?: string;
  campaign?: string;
}

export interface CallButtonProps extends ButtonProps {
  phoneNumber: string;
  trackCall?: boolean;
}

export interface BookingButtonProps extends ButtonProps {
  serviceId?: string;
  category?: string;
  priority?: 'high' | 'medium' | 'low';
}

export const ButtonStates: Record<string, ButtonState> = {
  primary: {
    default: 'bg-accent-orange text-white',
    hover: 'bg-accent-orange/90',
    active: 'bg-accent-orange/95',
    disabled: 'bg-accent-orange/50 cursor-not-allowed',
    loading: 'bg-accent-orange cursor-wait'
  },
  secondary: {
    default: 'border-2 border-primary-blue text-primary-blue',
    hover: 'bg-primary-blue text-white',
    active: 'bg-primary-navy text-white',
    disabled: 'border-gray-300 text-gray-300 cursor-not-allowed',
    loading: 'border-primary-blue text-primary-blue cursor-wait'
  },
  ghost: {
    default: 'text-primary-blue',
    hover: 'bg-primary-blue/5',
    active: 'bg-primary-blue/10',
    disabled: 'text-gray-300 cursor-not-allowed',
    loading: 'text-primary-blue cursor-wait'
  }
}