import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, MapPin, Search, Plane } from 'lucide-react';

interface LocationSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  locations: Array<{ id: string; name: string; address: string; isDisabled?: boolean; isSeparator?: boolean }>;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ 
  value, 
  onChange, 
  label, 
  placeholder, 
  locations 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredLocations, setFilteredLocations] = useState(locations);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedLocation = locations.find(loc => loc.id === value);

  useEffect(() => {
    const filtered = locations.filter(loc => 
      !loc.isDisabled && (
      loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setFilteredLocations(filtered);
  }, [searchTerm, locations]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLocationSelect = (locationId: string) => {
    onChange(locationId);
    setIsOpen(false);
    setSearchTerm('');
  };

  const getIcon = () => {
    if (label.toLowerCase().includes('airport')) {
      return <Plane className="h-5 w-5 text-gray-400" aria-hidden="true" />;
    }
    return <MapPin className="h-5 w-5 text-gray-400" aria-hidden="true" />;
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 text-left border-2 border-gray-200 rounded-xl hover:border-blue-300 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 min-h-[80px]"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={`Select ${label.toLowerCase()}. Currently selected: ${selectedLocation?.name || 'None selected'}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 min-h-[48px]">
              {getIcon()}
              <div className="flex flex-col justify-center min-h-[48px]">
                {selectedLocation ? (
                  <>
                    <div className="font-medium text-gray-900">{selectedLocation.name}</div>
                    <div className="text-sm text-gray-500">{selectedLocation.address}</div>
                  </>
                ) : (
                  <div className="text-gray-500 py-3">{placeholder}</div>
                )}
              </div>
            </div>
            <ChevronDown 
              className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden">
            <div className="p-3 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  aria-label="Search locations"
                />
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto" role="listbox">
              {(searchTerm ? filteredLocations : locations).length > 0 ? (
                (searchTerm ? filteredLocations : locations).map((location) => (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => handleLocationSelect(location.id)}
                    disabled={location.isDisabled}
                    className={`w-full text-left p-4 transition-colors duration-200 ${
                      location.isDisabled 
                        ? 'text-gray-300 cursor-default bg-transparent pointer-events-none p-1 text-xs select-none' 
                        : value === location.id 
                          ? 'bg-blue-50 text-blue-800' 
                          : 'text-gray-700 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none'
                    }`}
                    role="option"
                    aria-selected={value === location.id}
                    aria-disabled={location.isDisabled}
                  >
                    {location.isSeparator ? (
                      <div className="mx-4 my-2">
                        <div className="border-t border-gray-200"></div>
                      </div>
                    ) : (
                      <>
                        <div className="font-medium">{location.name}</div>
                        <div className="text-sm text-gray-500">{location.address}</div>
                      </>
                    )}
                  </button>
                ))
              ) : (
                <div className="p-4 text-gray-500 text-center">
                  No locations match your search
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationSelector;