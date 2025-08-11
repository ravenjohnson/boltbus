import React, { useRef } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CheckoutPage from './components/CheckoutPage';
import PlanYourTrip from './components/PlanYourTrip';
import Footer from './components/Footer';

function App() {
  const bookingAppRef = useRef<HTMLElement>(null);
  const [showCheckout, setShowCheckout] = React.useState(false);
  const [showPlanTrip, setShowPlanTrip] = React.useState(false);
  const [bookingData, setBookingData] = React.useState(null);

  const handleBookNow = (data: any) => {
    setBookingData(data);
    setShowCheckout(true);
    setShowPlanTrip(false);
    // Instantly scroll to top of page when navigating to checkout
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePlanTrip = () => {
    setShowPlanTrip(true);
    setShowCheckout(false);
    // Instantly scroll to top of page when navigating to plan trip
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    setShowCheckout(false);
    setShowPlanTrip(false);
    // Scroll to top when returning to home
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        bookingAppRef={bookingAppRef} 
        onPlanTrip={handlePlanTrip}
        onBackToHome={handleBackToHome}
        showBackButton={showCheckout || showPlanTrip}
      />
      
      {showCheckout ? (
        <CheckoutPage 
          bookingData={bookingData}
          onBack={handleBackToHome} 
        />
      ) : showPlanTrip ? (
        <PlanYourTrip />
      ) : (
        <main>
          <Hero ref={bookingAppRef} onBookNow={handleBookNow} />
        
          {/* Content area */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Plan Your Perfect Journey
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                  Discover Iceland's capital with our reliable airport shuttle service. 
                  Book your transfer and start exploring Reykjavík with confidence.
                </p>
              </div>
            </div>
          </section>
        </main>
      )}
      
      {!showCheckout && !showPlanTrip && <Footer />}
    </div>
  );
}

export default App;