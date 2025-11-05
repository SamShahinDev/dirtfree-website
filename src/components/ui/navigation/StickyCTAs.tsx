// src/components/ui/navigation/StickyCTAs.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../button';
import { Phone, MessageCircle, ArrowUp, Calendar } from 'lucide-react';

interface StickyCTAConfig {
  desktop: {
    enabled: boolean;
    position: 'top' | 'bottom' | 'side';
    showAfterScroll: number;
    hideOnPages?: string[];
  };
  mobile: {
    enabled: boolean;
    position: 'top' | 'bottom';
    alwaysVisible: boolean;
    hideOnScroll?: boolean;
  };
}

interface CTAButton {
  id: string;
  text: string;
  href?: string;
  onClick?: () => void;
  icon: string;
  variant: 'primary' | 'secondary' | 'outline';
  analytics: {
    event: string;
    category: string;
  };
}

interface StickyCTAsProps {
  config: StickyCTAConfig;
  buttons: CTAButton[];
  currentPage: string;
}

// Custom hook for scroll direction detection
const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollDirection = () => {
      const currentScrollY = window.pageYOffset;
      
      if (Math.abs(currentScrollY - lastScrollY) < 10) {
        ticking = false;
        return;
      }

      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      setScrollY(currentScrollY);
      setLastScrollY(currentScrollY > 0 ? currentScrollY : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollDirection);
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScrollY]);

  return { scrollDirection, scrollY };
};

// Custom hook for responsive behavior
const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return { isMobile };
};

// Icon mapping
const iconMap = {
  phone: Phone,
  chat: MessageCircle,
  calendar: Calendar,
  'arrow-up': ArrowUp,
};

// Analytics helper
const trackCTAClick = (button: CTAButton, position: string, device: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', button.analytics.event, {
      event_category: button.analytics.category,
      event_label: `${position}_${device}`,
      cta_id: button.id,
    });
  }
};

// Desktop Sticky Header Component
const DesktopStickyHeader: React.FC<{
  buttons: CTAButton[];
  isVisible: boolean;
  currentPage: string;
}> = ({ buttons, isVisible, currentPage }) => {
  const handleButtonClick = useCallback((button: CTAButton) => {
    trackCTAClick(button, 'desktop_header', 'desktop');
    if (button.onClick) {
      button.onClick();
    } else if (button.href) {
      window.location.href = button.href;
    }
  }, []);

  return (
    <div
      className={`
        fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 
        shadow-md transform transition-transform duration-300 ease-in-out
        ${isVisible ? 'translate-y-0' : '-translate-y-full'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Compact Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <span className="ml-2 font-semibold text-gray-900 hidden sm:block">
              Logo
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            {buttons.slice(0, 3).map((button) => {
              const IconComponent = iconMap[button.icon as keyof typeof iconMap];
              return (
                <Button
                  key={button.id}
                  variant={button.variant}
                  size="sm"
                  onClick={() => handleButtonClick(button)}
                  className="flex items-center space-x-2"
                >
                  {IconComponent && <IconComponent className="w-4 h-4" />}
                  <span className="hidden sm:inline">{button.text}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Mobile Bottom CTA Bar Component
const MobileBottomCTABar: React.FC<{
  buttons: CTAButton[];
  isVisible: boolean;
  scrollDirection: 'up' | 'down';
}> = ({ buttons, isVisible, scrollDirection }) => {
  const handleButtonClick = useCallback((button: CTAButton) => {
    trackCTAClick(button, 'mobile_bottom', 'mobile');
    if (button.onClick) {
      button.onClick();
    } else if (button.href) {
      window.location.href = button.href;
    }
  }, []);

  const shouldShow = isVisible && scrollDirection === 'up';

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 
        shadow-lg transform transition-transform duration-300 ease-in-out
        ${shouldShow ? 'translate-y-0' : 'translate-y-full'}
        md:hidden
      `}
    >
      <div className="grid grid-cols-3 gap-1 p-2">
        {buttons.slice(0, 3).map((button) => {
          const IconComponent = iconMap[button.icon as keyof typeof iconMap];
          return (
            <button
              key={button.id}
              onClick={() => handleButtonClick(button)}
              className="
                flex flex-col items-center justify-center p-3 rounded-lg
                text-center min-h-[60px] transition-colors duration-200
                hover:bg-gray-50 active:bg-gray-100 touch-manipulation
              "
              style={{ minHeight: '44px' }} // Accessibility touch target
            >
              {IconComponent && (
                <IconComponent 
                  className={`
                    w-5 h-5 mb-1
                    ${button.variant === 'primary' ? 'text-blue-600' : 'text-gray-600'}
                  `} 
                />
              )}
              <span 
                className={`
                  text-xs font-medium
                  ${button.variant === 'primary' ? 'text-blue-600' : 'text-gray-600'}
                `}
              >
                {button.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Floating Action Buttons Component
const FloatingActionButtons: React.FC<{
  buttons: CTAButton[];
  scrollY: number;
  isMobile: boolean;
}> = ({ buttons, scrollY, isMobile }) => {
  const handleButtonClick = useCallback((button: CTAButton) => {
    trackCTAClick(button, 'floating', isMobile ? 'mobile' : 'desktop');
    if (button.onClick) {
      button.onClick();
    } else if (button.href) {
      window.location.href = button.href;
    }
  }, [isMobile]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackCTAClick(
      { id: 'scroll-top', analytics: { event: 'scroll_to_top', category: 'navigation' } } as CTAButton,
      'floating',
      isMobile ? 'mobile' : 'desktop'
    );
  };

  // Filter floating buttons (usually call and chat)
  const floatingButtons = buttons.filter(b => b.id === 'call' || b.id === 'chat');
  const showScrollTop = scrollY > 1000;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col space-y-3">
      {/* Primary floating buttons */}
      {floatingButtons.map((button, index) => {
        const IconComponent = iconMap[button.icon as keyof typeof iconMap];
        return (
          <button
            key={button.id}
            onClick={() => handleButtonClick(button)}
            className={`
              w-14 h-14 rounded-full shadow-lg transition-all duration-300
              flex items-center justify-center touch-manipulation
              ${button.variant === 'primary' 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-white hover:bg-gray-50 text-gray-600 border border-gray-200'
              }
              ${isMobile ? 'mb-16' : ''} // Account for mobile bottom bar
              hover:scale-105 active:scale-95
            `}
            style={{ 
              minHeight: '44px', 
              minWidth: '44px',
              marginBottom: isMobile && index === floatingButtons.length - 1 ? '80px' : undefined
            }}
            title={button.text}
          >
            {IconComponent && <IconComponent className="w-6 h-6" />}
          </button>
        );
      })}
      
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="
            w-12 h-12 rounded-full bg-gray-800 hover:bg-gray-900 text-white
            shadow-lg transition-all duration-300 flex items-center justify-center
            hover:scale-105 active:scale-95 touch-manipulation
          "
          style={{ minHeight: '44px', minWidth: '44px' }}
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

// Main StickyCTAs Component
export const StickyCTAs: React.FC<StickyCTAsProps> = ({
  config,
  buttons,
  currentPage,
}) => {
  const { scrollDirection, scrollY } = useScrollDirection();
  const { isMobile } = useResponsive();

  // Check if current page should show CTAs
  const shouldHideOnCurrentPage = config.desktop.hideOnPages?.includes(currentPage);
  
  // Desktop visibility logic
  const showDesktopHeader = 
    !isMobile && 
    config.desktop.enabled && 
    !shouldHideOnCurrentPage &&
    scrollY > config.desktop.showAfterScroll;

  // Mobile visibility logic
  const showMobileCTAs = 
    isMobile && 
    config.mobile.enabled &&
    (config.mobile.alwaysVisible || scrollY > 100);

  return (
    <>
      {/* Desktop Sticky Header */}
      {!isMobile && (
        <DesktopStickyHeader
          buttons={buttons}
          isVisible={showDesktopHeader}
          currentPage={currentPage}
        />
      )}

      {/* Mobile Bottom CTA Bar */}
      {isMobile && config.mobile.enabled && (
        <MobileBottomCTABar
          buttons={buttons}
          isVisible={showMobileCTAs}
          scrollDirection={config.mobile.hideOnScroll ? scrollDirection : 'up'}
        />
      )}

      {/* Floating Action Buttons */}
      <FloatingActionButtons
        buttons={buttons}
        scrollY={scrollY}
        isMobile={isMobile}
      />
    </>
  );
};

export default StickyCTAs;