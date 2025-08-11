import React from 'react';
import { Users, Minus, Plus, Info, X } from 'lucide-react';

interface PassengerSelectorProps {
  passengers: {
    adults: number;
    children6to15: number;
    children1to5: number;
    carSeats: number;
  };
  onChange: (passengers: {
    adults: number;
    children6to15: number;
    children1to5: number;
    carSeats: number;
  }) => void;
}

const PassengerSelector: React.FC<PassengerSelectorProps> = ({ passengers, onChange }) => {
  const [showCarSeatInfo, setShowCarSeatInfo] = React.useState(false);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  // Handle click outside to close tooltip
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        buttonRef.current &&
        !tooltipRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowCarSeatInfo(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowCarSeatInfo(false);
        buttonRef.current?.focus();
      }
    };

    if (showCarSeatInfo) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showCarSeatInfo]);

  const updatePassengerCount = (type: keyof typeof passengers, change: number) => {
    const newCount = Math.max(type === 'adults' ? 1 : 0, passengers[type] + change);
    onChange({
      ...passengers,
      [type]: newCount,
    });
  };

  const passengerTypes = [
    {
      key: 'adults' as keyof typeof passengers,
      label: 'Adults',
      description: '16+ years',
      price: '3,990 ISK',
    },
    {
      key: 'children6to15' as keyof typeof passengers,
      label: 'Children',
      description: '6-15 years',
      price: '2,000 ISK',
      minValue: 0,
    },
    {
      key: 'children1to5' as keyof typeof passengers,
      label: 'Young Children',
      description: '1-5 years',
      price: 'Free',
      minValue: 0,
    },
    {
      key: 'carSeats' as keyof typeof passengers,
      label: 'Car Seats',
      description: 'For children under 135cm',
      price: '1,200 ISK each',
      minValue: 0,
      showInfo: true,
    },
  ];

  const totalChildren = passengers.children6to15 + passengers.children1to5;
  const hasChildren = totalChildren > 0;
  const hasCarSeats = passengers.carSeats > 0;
  
  // Conditional logic for disclaimer display
  // Show disclaimer ONLY when Young Children (1-5 years) selected AND no car seat selected
  const shouldShowDisclaimer = passengers.children1to5 > 0 && passengers.carSeats === 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <Users className="h-6 w-6 text-gray-400" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-gray-900">Passengers</h3>
      </div>
      
      <div className="space-y-4">
        {passengerTypes.map((type) => (
          <div key={type.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
            <div className="flex-1">
              <div className="font-medium text-gray-900">{type.label}</div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">{type.description}</span>
                {type.showInfo && (
                  <div className="relative">
                    <button
                      ref={buttonRef}
                      type="button"
                      onClick={() => setShowCarSeatInfo(!showCarSeatInfo)}
                      className="w-5 h-5 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-800 flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1"
                      aria-label="Car seat legal requirements information"
                      aria-expanded={showCarSeatInfo}
                      aria-describedby={showCarSeatInfo ? 'car-seat-tooltip' : undefined}
                    >
                      <Info className="h-3 w-3" aria-hidden="true" />
                    </button>
                    
                    {showCarSeatInfo && (
                      <div
                        ref={tooltipRef}
                        id="car-seat-tooltip"
                        role="tooltip"
                        className="absolute left-0 top-8 z-50 w-80 max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-in fade-in-0 zoom-in-95 duration-200"
                        style={{ 
                          transform: 'translateX(-50%)',
                          left: '50%'
                        }}
                      >
                        <div className="flex items-start justify-between space-x-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">Car Seat Requirements</h4>
                            <div className="text-sm text-gray-700 leading-relaxed space-y-2">
                              <p>Children under 135 cm must use an appropriate car seat or booster.</p>
                              <p>Children under 3 are not allowed to travel without a child seat.</p>
                              <p>Drivers are responsible for ensuring proper restraints.</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowCarSeatInfo(false)}
                            className="flex-shrink-0 w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            aria-label="Close car seat information tooltip"
                          >
                            <X className="h-4 w-4 text-gray-500" aria-hidden="true" />
                          </button>
                        </div>
                        
                        {/* Tooltip arrow */}
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                          <div className="w-4 h-4 bg-white border-l border-t border-gray-200 transform rotate-45"></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="text-sm font-medium text-blue-800">{type.price}</div>
            </div>
            
            {/* Render dropdown for adults, stepper for others */}
            {type.key === 'adults' ? (
              <div className="w-40">
                <select
                  value={passengers.adults}
                  onChange={(e) => onChange({
                    ...passengers,
                    adults: parseInt(e.target.value, 10)
                  })}
                  className="w-full py-3 px-4 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 appearance-none bg-white font-medium text-lg"
                  aria-label="Select number of adults"
                >
                  {/* Generate options from 1 to 10 adults */}
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'adult' : 'adults'}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => updatePassengerCount(type.key, -1)}
                  disabled={passengers[type.key] <= (type.minValue || 0)}
                  className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-blue-300 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label={`Decrease ${type.label} count`}
                >
                  <Minus className="h-4 w-4 text-gray-600" aria-hidden="true" />
                </button>
                
                <span 
                  className="w-12 text-center font-medium text-lg"
                  aria-label={`${passengers[type.key]} ${type.label}`}
                >
                  {passengers[type.key]}
                </span>
                
                <button
                  type="button"
                  onClick={() => updatePassengerCount(type.key, 1)}
                  className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-blue-300 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                  aria-label={`Increase ${type.label} count`}
                >
                  <Plus className="h-4 w-4 text-gray-600" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Car Seat Disclaimer - Only for Young Children without car seats */}
      {shouldShowDisclaimer && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-start space-x-3">
            <Info className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <div>
              <h4 className="font-medium text-amber-800 mb-1">Car Seat Reminder</h4>
              <p className="text-sm text-amber-700">
                You have selected {passengers.children1to5} young child{passengers.children1to5 > 1 ? 'ren' : ''} but no car seats. Children under 135 cm must use an appropriate car seat or booster.
                Children under 3 are not allowed to travel without a child seat. Drivers are responsible for ensuring proper restraints.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassengerSelector;