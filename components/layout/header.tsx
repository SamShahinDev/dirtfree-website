// components/layout/header.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Phone, 
  ChevronDown, 
  User,
  MapPin,
  Clock,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HeaderProps, NavigationItem } from '@/types/layout';

// Navigation data
const navigationItems: NavigationItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'Carpet Cleaning',
        href: '/services/carpet-cleaning',
        description: 'Deep steam cleaning and stain removal'
      },
      {
        label: 'Upholstery Cleaning',
        href: '/services/upholstery-cleaning',
        description: 'Furniture and fabric cleaning'
      },
      {
        label: 'Tile & Grout Cleaning',
        href: '/services/tile-grout-cleaning',
        description: 'Professional tile restoration'
      },
      {
        label: 'Area Rug Cleaning',
        href: '/services/area-rug-cleaning',
        description: 'Specialized rug care and cleaning'
      },
      {
        label: 'Pet Odor Removal',
        href: '/services/pet-odor-removal',
        description: 'Complete pet stain and odor elimination'
      },
      {
        label: 'Commercial Cleaning',
        href: '/services/commercial-cleaning',
        description: 'Business and office cleaning services'
      }
    ]
  },
  {
    label: 'About',
    href: '/about'
  },
  {
    label: 'Reviews',
    href: '/reviews'
  },
  {
    label: 'Blog',
    href: '/blog'
  },
  {
    label: 'Contact',
    href: '/contact'
  }
];

// Navigation Menu Component
const NavigationMenu: React.FC<{ item: NavigationItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = pathname === item.href || 
    (item.children && item.children.some(child => pathname === child.href));

  if (item.children) {
    return (
      <div 
        className="relative group"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <button
          className={cn(
            "flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary-red",
            isActive ? "text-primary-red" : "text-gray-700"
          )}
        >
          <span>{item.label}</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        
        {/* Mega Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-4 z-50">
            <div className="px-4 py-2 border-b border-gray-100">
              <h3 className="font-semibold text-primary-navy">{item.label}</h3>
            </div>
            <div className="p-2">
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-sm text-gray-900">
                    {child.label}
                  </div>
                  {child.description && (
                    <div className="text-xs text-gray-600 mt-1">
                      {child.description}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary-red",
        isActive ? "text-primary-red" : "text-gray-700"
      )}
    >
      {item.label}
    </Link>
  );
};

// Mobile Menu Component
const MobileMenu: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  items: NavigationItem[] 
}> = ({ isOpen, onClose, items }) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Image 
            src="/images/logo.svg"
            alt="Dirt Free Carpet"
            width={140}
            height={45}
          />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        <nav className="flex flex-col p-4 space-y-2">
          {items.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <>
                  <button
                    onClick={() => setExpandedItem(
                      expandedItem === item.label ? null : item.label
                    )}
                    className="flex items-center justify-between w-full p-3 text-left rounded-md hover:bg-gray-50"
                  >
                    <span className="font-medium">{item.label}</span>
                    <ChevronDown 
                      className={cn(
                        "w-4 h-4 transition-transform",
                        expandedItem === item.label && "rotate-180"
                      )} 
                    />
                  </button>
                  {expandedItem === item.label && (
                    <div className="pl-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            "block p-2 text-sm rounded-md hover:bg-gray-50",
                            pathname === child.href && "bg-primary-red/10 text-primary-red"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block p-3 rounded-md hover:bg-gray-50 font-medium",
                    pathname === item.href && "bg-primary-red/10 text-primary-red"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          
          {/* Mobile Actions */}
          <div className="pt-4 mt-4 border-t border-gray-200 space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/portal">
                <User className="w-4 h-4 mr-2" />
                Customer Portal
              </Link>
            </Button>
            <Button className="w-full" asChild>
              <Link href="/quote">Get Free Quote</Link>
            </Button>
            <a 
              href="tel:7137302782"
              className="flex items-center justify-center w-full p-3 bg-primary-red text-white rounded-md font-medium"
            >
              <Phone className="w-4 h-4 mr-2" />
              (713) 730-2782
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ 
  transparent = false, 
  sticky = true,
  className 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={cn(
          "w-full z-40 transition-all duration-300",
          sticky && "sticky top-0",
          transparent && !isScrolled 
            ? "bg-white/90 backdrop-blur-sm" 
            : "bg-white shadow-sm",
          className
        )}
      >
        {/* Top Bar */}
        <div className="hidden md:block bg-primary-navy text-white text-xs">
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>Serving Greater Houston Area</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>Mon-Fri 8AM-6PM, Sat 9AM-4PM</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <a href="mailto:info@dirtfreecarpet.com" className="flex items-center hover:text-primary-red transition-colors">
                  <Mail className="w-3 h-3 mr-1" />
                  info@dirtfreecarpet.com
                </a>
                <Link 
                  href="/portal" 
                  className="hover:text-primary-red transition-colors"
                >
                  Customer Portal
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image 
                src="/images/logo.svg"
                alt="Dirt Free Carpet Cleaning Houston"
                width={180}
                height={60}
                priority
              />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <NavigationMenu key={item.label} item={item} />
              ))}
            </nav>
            
            {/* Header Actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden xl:flex items-center text-sm">
                <Phone className="w-4 h-4 mr-2 text-primary-red" />
                <a 
                  href="tel:7137302782"
                  className="font-semibold hover:text-primary-red transition-colors"
                >
                  (713) 730-2782
                </a>
              </div>
              
              <Button 
                variant="outline" 
                size="sm"
                className="hidden md:inline-flex"
                asChild
              >
                <Link href="/portal">
                  <User className="w-4 h-4 mr-2" />
                  Portal
                </Link>
              </Button>
              
              <Button variant="default" size="sm" asChild>
                <Link href="/quote">Get Free Quote</Link>
              </Button>
              
              {/* Mobile Menu Toggle */}
              <Button 
                variant="ghost" 
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        items={navigationItems}
      />
    </>
  );
};