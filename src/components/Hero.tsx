import React, { forwardRef } from 'react';
import BookingForm from './BookingForm';
import { BookingData } from './BookingForm';

interface HeroProps {
  onBookNow?: (bookingData: BookingData) => void;
}

const Hero = forwardRef<HTMLElement, HeroProps>(({ onBookNow }, ref) => {
  return (
    <section 
      ref={ref}
      className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 py-16 lg:py-24" 
      id="book"
      data-booking-app="true"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Your Gateway to
            <span className="block text-blue-200">Reykjavík</span>
          </h1>
        </div>

        {/* Booking Form */}
        <div className="max-w-4xl mx-auto">
          <BookingForm onBookNow={onBookNow} />
        </div>
        
        {/* Subtitle moved below booking form */}
        <div className="text-center mt-8">
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Reliable airport shuttle service connecting Keflavík Airport 
            to the heart of Iceland's vibrant capital
          </p>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;