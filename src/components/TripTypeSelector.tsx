import React from 'react';
import { ArrowRight, RefreshCw, ArrowLeft, Info } from 'lucide-react';

interface TripTypeSelectorProps {
  value: 'one-way' | 'round-trip' | 'reverse';
  onChange: (value: 'one-way' | 'round-trip' | 'reverse') => void;
}

const TripTypeSelector: React.FC<TripTypeSelectorProps> = ({ value, onChange }) => {
  const tripTypes = [
    {
      id: 'one-way',
      label: 'One Way',
      icon: ArrowRight,
    },
    {
      id: 'round-trip',
      label: 'Round Trip',
      icon: RefreshCw,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tripTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onChange(type.id as 'one-way' | 'round-trip' | 'reverse')}
              className={`py-3 px-4 border-2 rounded-xl transition-all duration-200 text-left focus:outline-none focus:ring-4 focus:ring-blue-300 ${
                value === type.id
                  ? 'border-blue-300 text-blue-800'
                  : 'border-gray-200 text-gray-700 hover:border-blue-300'
              }`}
              aria-pressed={value === type.id}
              aria-label={`Select ${type.label} trip type: ${type.description}`}
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  className={`h-5 w-5 ${
                    value === type.id ? 'text-blue-800' : 'text-gray-400'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <div className="font-medium">{type.label}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TripTypeSelector;