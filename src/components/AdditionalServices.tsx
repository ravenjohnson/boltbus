import React from 'react';
import { Bike, Package, Minus, Plus, Info, X } from 'lucide-react';

interface AdditionalServicesProps {
  additionalServices: {
    enabled: boolean;
    bikes: number;
    other: number;
  };
  onChange: (additionalServices: {
    enabled: boolean;
    bikes: number;
    other: number;
  }) => void;
}

const AdditionalServices: React.FC<AdditionalServicesProps> = ({
  additionalServices,
  onChange,
}) => {
  const [showTooltip, setShowTooltip] = React.useState(false);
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
        setShowTooltip(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowTooltip(false);
        buttonRef.current?.focus();
      }
    };

    if (showTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showTooltip]);

  const toggleServices = () => {
    onChange({
      ...additionalServices,
      enabled: !additionalServices.enabled,
      bikes: !additionalServices.enabled ? additionalServices.bikes : 0,
      other: !additionalServices.enabled ? additionalServices.other : 0,
    });
  };

  const updateServiceCount = (type: 'bikes' | 'other', change: number) => {
    const newCount = Math.max(0, additionalServices[type] + change);
    onChange({
      ...additionalServices,
      [type]: newCount,
    });
  };

  const serviceTypes = [
    {
      key: 'bikes' as const,
      label: 'Bikes',
      description: 'Bicycle transport',
      price: '1,500 ISK each',
      icon: Bike,
    },
    {
      key: 'other' as const,
      label: 'Other Equipment',
      description: 'Skis, golf bags, etc.',
      price: '2,500 ISK each',
      icon: Package,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <h3 className="text-lg font-semibold text-gray-900">Additional Services</h3>
        <div className="relative">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setShowTooltip(!showTooltip)}
            className="w-5 h-5 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-800 flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1"
            aria-label="Additional services information"
            aria-expanded={showTooltip}
            aria-describedby={showTooltip ? 'services-tooltip' : undefined}
          >
            <Info className="h-3 w-3" aria-hidden="true" />
          </button>
          
          {showTooltip && (
            <div
              ref={tooltipRef}
              id="services-tooltip"
              role="tooltip"
              className="absolute left-0 top-8 z-50 w-80 max-w-sm bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-in fade-in-0 zoom-in-95 duration-200"
              style={{ 
                transform: 'translateX(-50%)',
                left: '50%'
              }}
            >
              <div className="flex items-start justify-between space-x-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">Additional Services</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Additional services available for oversized and specialty baggage items such as skis, snowboards, golf bags, surfboards, and other sporting equipment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTooltip(false)}
                  className="flex-shrink-0 w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  aria-label="Close information tooltip"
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
      </div>
      
      {/* Toggle Switch */}
      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
        <div>
          <div className="font-medium text-gray-900">Need extra equipment transport?</div>
          <div className="text-sm text-gray-500">Add bikes, skis, golf bags, and more</div>
        </div>
        <button
          type="button"
          onClick={toggleServices}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300 ${
            additionalServices.enabled ? 'bg-blue-800' : 'bg-gray-200'
          }`}
          role="switch"
          aria-checked={additionalServices.enabled}
          aria-label="Toggle additional services"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
              additionalServices.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Service Options */}
      {additionalServices.enabled && (
        <div className="space-y-4 pl-4 border-l-4 border-blue-100">
          {serviceTypes.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-blue-50">
                <div className="flex items-center space-x-3">
                  <Icon className="h-6 w-6 text-blue-800" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-gray-900">{service.label}</div>
                    <div className="text-sm text-gray-500">{service.description}</div>
                    <div className="text-sm font-medium text-blue-800">{service.price}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => updateServiceCount(service.key, -1)}
                    disabled={additionalServices[service.key] <= 0}
                    className="w-10 h-10 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center hover:border-blue-300 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    aria-label={`Decrease ${service.label} count`}
                  >
                    <Minus className="h-4 w-4 text-gray-600" aria-hidden="true" />
                  </button>
                  
                  <span 
                    className="w-12 text-center font-medium text-lg"
                    aria-label={`${additionalServices[service.key]} ${service.label}`}
                  >
                    {additionalServices[service.key]}
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => updateServiceCount(service.key, 1)}
                    className="w-10 h-10 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center hover:border-blue-300 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                    aria-label={`Increase ${service.label} count`}
                  >
                    <Plus className="h-4 w-4 text-gray-600" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdditionalServices;