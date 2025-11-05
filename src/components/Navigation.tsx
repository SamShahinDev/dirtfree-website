'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Home,
  Building2,
  Droplets,
  Sofa,
  PawPrint,
  CloudRain,
  Wind,
  Package,
  MapPin,
  ChevronRight,
  ArrowRight,
  Sparkles,
  User,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useSSOSession } from '@/hooks/useSSOSession';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { session, isAuthenticated, logout } = useSSOSession();

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Add background when scrolled past 20px
          setIsScrolled(currentScrollY > 20);

          // Hide on scroll down, show on scroll up
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsVisible(false);
          } else {
            setIsVisible(true);
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const services = [
    {
      name: 'Residential Carpet Cleaning',
      href: '/services/carpet-cleaning',
      icon: <Home className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Commercial Carpet Cleaning',
      href: '/services/commercial-cleaning',
      icon: <Building2 className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Tile & Grout Cleaning',
      href: '/services/tile-grout',
      icon: <Droplets className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Upholstery Cleaning',
      href: '/services/upholstery-cleaning',
      icon: <Sofa className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Pet Stain & Odor Removal',
      href: '/services/pet-stain-removal',
      icon: <PawPrint className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Water Damage Restoration',
      href: '/services/water-damage-restoration',
      icon: <CloudRain className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Air Duct Cleaning',
      href: '/services/air-duct',
      icon: <Wind className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Area Rug Cleaning',
      href: '/services/area-rug-cleaning',
      icon: <Package className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Natural Stone Cleaning',
      href: '/services/natural-stone-cleaning',
      icon: <Sparkles className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
  ];

  const serviceAreas = [
    {
      name: 'Houston',
      href: '/service-areas/houston',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Katy',
      href: '/service-areas/katy',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Sugar Land',
      href: '/service-areas/sugar-land',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Cypress',
      href: '/service-areas/cypress',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'The Woodlands',
      href: '/service-areas/the-woodlands',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Pearland',
      href: '/service-areas/pearland',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Spring',
      href: '/service-areas/spring',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
    {
      name: 'Tomball',
      href: '/service-areas/tomball',
      icon: <MapPin className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
    },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white',
        isVisible
          ? 'translate-y-0'
          : '-translate-y-full'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Dirt Free Carpet
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">

                {/* Home */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/"
                      className={cn(
                        'text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 text-sm',
                        pathname === '/' && 'text-blue-600'
                      )}
                    >
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Services Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 font-medium">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[550px] p-4 bg-gradient-to-br from-white to-slate-50">

                      {/* Header */}
                      <div className="mb-4 pb-4 border-b border-gray-200">
                        <h3 className="text-base font-bold text-gray-900 mb-1">Our Services</h3>
                        <p className="text-xs text-gray-600">Professional cleaning for every need</p>
                      </div>

                      {/* Services Grid */}
                      <ul className="grid grid-cols-2 gap-2 mb-4">
                        {services.map((service) => (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-blue-100"
                            >
                              {/* Icon Circle */}
                              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                {service.icon}
                              </div>

                              {/* Text */}
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                                  {service.name}
                                </div>
                              </div>

                              {/* Arrow */}
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {/* Footer */}
                      <Link
                        href="/services"
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                      >
                        <span className="text-sm font-semibold">Browse All Services</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Service Areas Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 font-medium">
                    Service Areas
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[550px] p-4 bg-gradient-to-br from-white to-slate-50">

                      {/* Header */}
                      <div className="mb-4 pb-4 border-b border-gray-200">
                        <h3 className="text-base font-bold text-gray-900 mb-1">Service Areas</h3>
                        <p className="text-xs text-gray-600">Serving Greater Houston Area</p>
                      </div>

                      {/* Areas Grid */}
                      <ul className="grid grid-cols-2 gap-2 mb-4">
                        {serviceAreas.map((area) => (
                          <li key={area.href}>
                            <Link
                              href={area.href}
                              className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-blue-100"
                            >
                              {/* Icon Circle */}
                              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                {area.icon}
                              </div>

                              {/* Text */}
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                                  {area.name}
                                </div>
                              </div>

                              {/* Arrow */}
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {/* Footer */}
                      <Link
                        href="/service-areas"
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                      >
                        <span className="text-sm font-semibold">View All Service Areas</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* About */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/about"
                      className={cn(
                        'text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 text-sm',
                        pathname === '/about' && 'text-blue-600'
                      )}
                    >
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Reviews */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/reviews"
                      className={cn(
                        'text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 text-sm',
                        pathname === '/reviews' && 'text-blue-600'
                      )}
                    >
                      Reviews
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Contact */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/contact"
                      className={cn(
                        'text-gray-700 hover:text-blue-600 font-medium transition-colors px-3 py-2 text-sm',
                        pathname === '/contact' && 'text-blue-600'
                      )}
                    >
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Side: Phone + CTA/User Menu */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:7137302782"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">(713) 730-2782</span>
            </a>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Welcome, <span className="font-semibold text-gray-900">{session?.firstName}</span>!
                </span>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <User className="w-4 h-4" />
                      My Account
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span className="font-semibold">{session?.name}</span>
                        <span className="text-xs font-normal text-gray-500">{session?.email}</span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <a
                        href={process.env.NEXT_PUBLIC_PORTAL_URL || '#'}
                        className="flex items-center cursor-pointer"
                      >
                        <User className="w-4 h-4 mr-2" />
                        Customer Portal
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/my-bookings" className="flex items-center cursor-pointer">
                        <Package className="w-4 h-4 mr-2" />
                        My Bookings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="flex items-center cursor-pointer text-red-600 focus:text-red-600"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <>
                <Button
                  asChild
                  variant="ghost"
                  className="text-gray-700 hover:text-blue-600"
                >
                  <a href={`${process.env.NEXT_PUBLIC_PORTAL_URL || '#'}/login`}>
                    Sign In
                  </a>
                </Button>
                <Button
                  asChild
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Link href="/contact">Get Free Quote</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Mobile Menu */}
          <div className="fixed top-16 left-0 right-0 bg-white z-40 md:hidden shadow-lg max-h-[calc(100vh-64px)] overflow-y-auto">
            <nav className="flex flex-col">
              {/* Phone Link - Primary CTA */}
              <a
                href="tel:7137302782"
                className="flex items-center justify-center gap-3 bg-blue-600 text-white px-4 py-4 hover:bg-blue-700 transition-all font-bold text-lg shadow-md hover:shadow-lg m-3 rounded-lg whitespace-nowrap"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="whitespace-nowrap">(713) 730-2782</span>
              </a>

              {/* Home Link */}
              <Link
                href="/"
                className={cn(
                  'px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors',
                  pathname === '/' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                )}
              >
                Home
              </Link>

              {/* Services Section */}
              <div className="border-b-2 border-gray-200">
                <div className="px-4 py-3.5 text-xs font-bold text-gray-900 uppercase tracking-wider bg-gray-100">
                  Services
                </div>
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className={cn(
                      'px-4 py-3 text-sm border-b border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center gap-3 rounded-none',
                      pathname === service.href ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                    )}
                  >
                    <span className="flex-shrink-0">{service.icon}</span>
                    <span>{service.name}</span>
                  </Link>
                ))}
              </div>

              {/* Service Areas Section */}
              <div className="border-b-2 border-gray-200">
                <div className="px-4 py-3.5 text-xs font-bold text-gray-900 uppercase tracking-wider bg-gray-100">
                  Service Areas
                </div>
                {serviceAreas.map((area) => (
                  <Link
                    key={area.href}
                    href={area.href}
                    className={cn(
                      'px-4 py-3 text-sm border-b border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center gap-3 rounded-none',
                      pathname === area.href ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                    )}
                  >
                    <span className="flex-shrink-0">{area.icon}</span>
                    <span>{area.name}</span>
                  </Link>
                ))}
              </div>

              {/* About Link */}
              <Link
                href="/about"
                className={cn(
                  'px-4 py-3 border-b border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-all text-sm',
                  pathname === '/about' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                )}
              >
                About
              </Link>

              {/* Reviews Link */}
              <Link
                href="/reviews"
                className={cn(
                  'px-4 py-3 border-b border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-all text-sm',
                  pathname === '/reviews' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                )}
              >
                Reviews
              </Link>

              {/* Contact Link */}
              <Link
                href="/contact"
                className={cn(
                  'px-4 py-3 border-b border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-all text-sm font-semibold text-blue-600',
                  pathname === '/contact' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-blue-600'
                )}
              >
                Contact
              </Link>

              {/* User Section */}
              <div className="border-t-2 border-gray-200 bg-gray-50 mt-2">
                {isAuthenticated ? (
                  <>
                    <div className="px-4 py-4 border-b border-gray-200">
                      <p className="text-sm text-gray-600">
                        Welcome, <span className="font-bold text-gray-900">{session?.firstName}</span>!
                      </p>
                    </div>
                    <a
                      href={process.env.NEXT_PUBLIC_PORTAL_URL || '#'}
                      className="px-4 py-3.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all border-b border-gray-100 block text-sm"
                    >
                      <User className="w-4 h-4 inline mr-2" />
                      Customer Portal
                    </a>
                    <Link
                      href="/my-bookings"
                      className="px-4 py-3.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all border-b border-gray-100 block text-sm"
                    >
                      <Package className="w-4 h-4 inline mr-2" />
                      My Bookings
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-3.5 text-red-600 hover:bg-red-50 transition-all text-sm"
                    >
                      <LogOut className="w-4 h-4 inline mr-2" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href={`${process.env.NEXT_PUBLIC_PORTAL_URL || '#'}/login`}
                      className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all border-b border-gray-100 block text-sm"
                    >
                      Sign In
                    </a>
                    <Link
                      href="/contact"
                      className="flex items-center justify-center gap-2 mx-3 my-3 px-6 py-4 bg-blue-600 text-white hover:bg-blue-700 transition-all font-bold text-lg shadow-md hover:shadow-lg rounded-lg"
                    >
                      Get Free Quote
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
