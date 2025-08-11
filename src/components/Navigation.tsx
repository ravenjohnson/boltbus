import React, { useState } from 'react';
import { useEffect, useRef } from 'react';
import { Menu, X, Bus } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

interface NavigationProps {
  bookingAppRef?: React.RefObject<HTMLElement>;
  onPlanTrip?: () => void;
  onBackToHome?: () => void;
  showBackButton?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ 
  bookingAppRef, 
  onPlanTrip, 
  onBackToHome, 
  showBackButton = false 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Handle scroll effect for enhanced styling and dynamic hiding
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic header hiding based on booking app position
  useEffect(() => {
    if (!bookingAppRef?.current) return;

    const bookingElement = bookingAppRef.current;
    
    // Create intersection observer to watch booking app
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When booking app intersects with top of viewport
          const isAtTop = entry.boundingClientRect.top <= 0 && entry.isIntersecting;
          
          // Hide header when booking app reaches top, show when it moves away
          setIsHidden(isAtTop);
        });
      },
      {
        // Watch for intersection at the very top of viewport
        rootMargin: '0px 0px -99% 0px',
        threshold: 0
      }
    );

    observer.observe(bookingElement);

    return () => {
      observer.disconnect();
    };
  }, [bookingAppRef]);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav 
      ref={headerRef}
      className={`bg-white border-b border-gray-200 sticky top-0 z-[1100] transition-all duration-200 ${
        isScrolled ? 'shadow-lg bg-white/95 backdrop-blur-sm' : 'shadow-sm'
      } ${
        isHidden ? 'dynamic-header-hidden' : 'dynamic-header-visible'
      }`} 
      role="navigation" 
      aria-label="Main navigation"
      ref={navRef}
      style={{ zIndex: 1100 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Bus className="h-8 w-8 text-blue-800 mr-3" aria-hidden="true" />
            <button
              onClick={onBackToHome}
              className="text-2xl font-bold text-blue-800 hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md"
            >
              Flybus
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {showBackButton ? (
                <button
                  onClick={onBackToHome}
                  className="text-blue-800 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  ← Back to Home
                </button>
              ) : (
                <a 
                  href="#book" 
                  className="text-blue-800 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                  aria-current="page"
                >
                  Book a ticket
                </a>
              )}
              <button
                onClick={onPlanTrip}
                className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Plan your trip
              </button>
              <a 
                href="#book" 
                className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Um Flybus
              </a>
            </div>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <LanguageSwitcher />
            
            {/* Partners Button */}
            <button
              type="button"
              className="text-gray-700 hover:text-blue-800 px-4 py-2 text-sm font-medium rounded-md border border-gray-300 hover:border-blue-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1"
              aria-label="Partners"
            >
              Partners
            </button>
            
            {/* My Booking Button */}
            <button
              type="button"
              className="bg-blue-800 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1"
              aria-label="My booking"
            >
              My booking
            </button>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-800 transition-colors duration-200"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
          {showBackButton ? (
            <button
              onClick={onBackToHome}
              className="text-blue-800 block px-3 py-2 text-base font-medium border-l-4 border-blue-800 bg-blue-50 w-full text-left"
            >
              ← Back to Home
            </button>
          ) : (
            <a 
              href="#book" 
              className="text-blue-800 block px-3 py-2 text-base font-medium border-l-4 border-blue-800 bg-blue-50"
              aria-current="page"
            >
              Book a ticket
            </a>
          )}
          <button
            onClick={onPlanTrip}
            className="text-gray-700 hover:text-blue-800 hover:bg-gray-50 block px-3 py-2 text-base font-medium transition-colors duration-200 w-full text-left"
          >
            Plan your trip
          </button>
          <a 
            href="#about" 
            className="text-gray-700 hover:text-blue-800 hover:bg-gray-50 block px-3 py-2 text-base font-medium transition-colors duration-200"
          >
            Um Flybus
          </a>
          
          {/* Mobile Action Buttons */}
          <div className="pt-4 border-t border-gray-200 space-y-2">
            <div className="px-3 py-2 flex justify-start">
              <LanguageSwitcher />
            </div>
            <button
              type="button"
              className="w-full text-left text-gray-700 hover:text-blue-800 hover:bg-gray-50 block px-3 py-2 text-base font-medium transition-colors duration-200"
              aria-label="Partners"
            >
              Partners
            </button>
            <button
              type="button"
              className="w-full text-left bg-blue-800 hover:bg-blue-700 text-white block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200"
              aria-label="My booking"
            >
              My booking
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;