import React from 'react';
import { Bus, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isNearBottom, setIsNearBottom] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Check if user is near the bottom of the page (within 200px)
      const nearBottom = scrollTop + windowHeight >= documentHeight - 200;
      setIsNearBottom(nearBottom);
      
      // Auto-expand when near bottom, but allow manual toggle
      if (nearBottom && !isExpanded) {
        setIsExpanded(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isExpanded]);

  return (
    <footer 
      className={`bg-gray-900 text-white transition-all duration-300 ease-in-out ${
        isExpanded ? 'py-12' : 'py-2'
      }`} 
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Collapsed Footer - Always Visible */}
        <div className={`${isExpanded ? 'hidden' : 'block'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Bus className="h-6 w-6 text-blue-400" aria-hidden="true" />
              <span className="text-lg font-bold">Flybus</span>
              <span className="text-sm text-gray-300 hidden sm:block">Iceland's Airport Shuttle</span>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="tel:+3545800000" 
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hidden md:block"
                aria-label="Call Flybus"
              >
                +354 580 0000
              </a>
              <button
                onClick={() => setIsExpanded(true)}
                className="bg-blue-800 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
                aria-label="Expand footer information"
              >
                More Info
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Footer - Full Content */}
        <div className={`${isExpanded ? 'block' : 'hidden'}`}>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center">
              <Bus className="h-8 w-8 text-blue-400 mr-3" aria-hidden="true" />
              <span className="text-2xl font-bold">Flybus</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-1"
              aria-label="Minimize footer"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Iceland's premier airport shuttle service, connecting travelers 
              between Keflavík International Airport and Reykjavík since 1978. 
              Reliable, comfortable, and affordable transportation for every journey.
            </p>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" aria-hidden="true" />
                <span className="text-gray-300">Reykjavík Terminal: BSÍ Bus Terminal</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" aria-hidden="true" />
                <a 
                  href="tel:+3545800000" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                  aria-label="Call Flybus at +354 580 0000"
                >
                  +354 580 0000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" aria-hidden="true" />
                <a 
                  href="mailto:info@flybus.is" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                  aria-label="Email Flybus at info@flybus.is"
                >
                  info@flybus.is
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2" aria-label="Footer navigation">
              <a 
                href="#book" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Book a Ticket
              </a>
              <a 
                href="#schedule" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Schedule & Routes
              </a>
              <a 
                href="#prices" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Prices & Discounts
              </a>
              <a 
                href="#terms" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Terms & Conditions
              </a>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <nav className="flex flex-col space-y-2" aria-label="Services navigation">
              <a 
                href="#airport-transfer" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Airport Transfer
              </a>
              <a 
                href="#group-bookings" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Group Bookings
              </a>
              <a 
                href="#hotel-pickup" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Hotel Pickup
              </a>
              <a 
                href="#accessibility" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Accessibility
              </a>
            </nav>
          </div>
        </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center ${
          isExpanded ? 'block' : 'hidden'
        }`}>
          <p className="text-gray-400 text-sm">
            © 2025 Flybus Iceland. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a 
              href="#privacy" 
              className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a 
              href="#cookies" 
              className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
            >
              Cookie Policy
            </a>
            <a 
              href="#support" 
              className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
            >
              Customer Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;