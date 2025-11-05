// src/components/reviews/social-proof-provider.tsx
'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { SocialProofWidget, useSocialProofData } from './social-proof-widget';

interface SocialProofContextType {
  showWidget: boolean;
  setShowWidget: (show: boolean) => void;
}

const SocialProofContext = createContext<SocialProofContextType | undefined>(undefined);

interface SocialProofProviderProps {
  children: ReactNode;
  enabled?: boolean;
  position?: 'bottom-left' | 'bottom-right' | 'top-banner';
  showOnMobile?: boolean;
  onViewReviews?: () => void;
}

export const SocialProofProvider: React.FC<SocialProofProviderProps> = ({
  children,
  enabled = true,
  position = 'bottom-left',
  showOnMobile = true,
  onViewReviews,
}) => {
  const [showWidget, setShowWidget] = React.useState(enabled);
  const { events, isLoading } = useSocialProofData();

  const contextValue = {
    showWidget,
    setShowWidget,
  };

  return (
    <SocialProofContext.Provider value={contextValue}>
      {children}
      {showWidget && !isLoading && (
        <SocialProofWidget
          events={events}
          position={position}
          showOnMobile={showOnMobile}
          onViewReviews={onViewReviews}
        />
      )}
    </SocialProofContext.Provider>
  );
};

export const useSocialProof = () => {
  const context = useContext(SocialProofContext);
  if (!context) {
    throw new Error('useSocialProof must be used within a SocialProofProvider');
  }
  return context;
};