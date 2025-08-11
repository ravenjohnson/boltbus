import React, { useState, useEffect } from 'react';
import TripTypeSelector from './TripTypeSelector';
import LocationSelector from './LocationSelector';
import DateTimePicker from './DateTimePicker';
import PassengerSelector from './PassengerSelector';
import AdditionalServices from './AdditionalServices';
import PriceCalculator from './PriceCalculator';

export interface BookingData {
  tripType: 'one-way' | 'round-trip' | 'reverse';
  fromLocation: string;
  toLocation: string;
  departureDate: string;
  departureTime: string;
  returnDate: string;
  returnTime: string;
  passengers: {
    adults: number;
    children6to15: number;
    children1to5: number;
    carSeats: number;
  };
  additionalServices: {
    enabled: boolean;
    bikes: number;
    other: number;
  };
}

import { BookingData } from './BookingForm';

interface BookingFormProps {
  onBookNow?: (bookingData: BookingData) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onBookNow }) => {
  const [bookingData, setBookingData] = useState<BookingData>({
    tripType: 'one-way',
    fromLocation: '',
    toLocation: '',
    departureDate: '',
    departureTime: '',
    returnDate: '',
    returnTime: '',
    passengers: {
      adults: 1,
      children6to15: 0,
      children1to5: 0,
      carSeats: 0,
    },
    additionalServices: {
      enabled: false,
      bikes: 0,
      other: 0,
    },
  });

  const [totalPrice, setTotalPrice] = useState(0);

  // Define all available locations with proper structure
  const allLocations = [
    { id: 'kef-airport', name: 'Keflavík Airport (KEF)', address: 'Keflavík International Airport' },
    { id: 'separator-1', name: '', address: '', isDisabled: true, isSeparator: true },
    { id: 'bsi-terminal', name: 'BSÍ Bus Terminal', address: 'Vatnsmýrarvegur 10, 101 Reykjavík' },
    { id: 'hotel-centrum', name: 'Hotel Reykjavík Centrum', address: 'Aðalstræti 16, 101 Reykjavík' },
    { id: 'hilton-nordica', name: 'Hilton Reykjavík Nordica', address: 'Suðurlandsbraut 2, 108 Reykjavík' },
    { id: 'hotel-borg', name: 'Hotel Borg', address: 'Pósthússtræti 11, 101 Reykjavík' },
    { id: 'canopy-hilton', name: 'Canopy by Hilton Reykjavík City Centre', address: 'Smáralind, 201 Kópavogur' },
    { id: 'city-hostel', name: 'Reykjavík City Hostel', address: 'Sundlaugavegur 34, 105 Reykjavík' },
    { id: 'harpa-hall', name: 'Harpa Concert Hall', address: 'Austurbakki 2, 101 Reykjavík' },
    { id: 'hallgrimskirkja', name: 'Hallgrímskirkja Church', address: 'Hallgrímstorg 101, 101 Reykjavík' },
    { id: 'perlan-museum', name: 'Perlan Museum', address: 'Varmahlíð 1, 105 Reykjavík' },
    { id: 'laugavegur', name: 'Laugavegur Shopping Street', address: 'Laugavegur, 101 Reykjavík' }
  ];

  // Helper functions to get location options based on trip type
  const getFromLocations = () => {
    return allLocations;
  };

  const getToLocations = () => {
    return allLocations;
  };

  // Calculate total price whenever booking data changes
  useEffect(() => {
    const adultsPrice = bookingData.passengers.adults * 3990;
    const children6to15Price = bookingData.passengers.children6to15 * 2000;
    const carSeatsPrice = bookingData.passengers.carSeats * 1200;
    const bikesPrice = bookingData.additionalServices.enabled ? bookingData.additionalServices.bikes * 1500 : 0;
    const otherPrice = bookingData.additionalServices.enabled ? bookingData.additionalServices.other * 2500 : 0;
    
    let basePrice = adultsPrice + children6to15Price + carSeatsPrice + bikesPrice + otherPrice;
    
    // Double the price for round trips
    if (bookingData.tripType === 'round-trip') {
      basePrice *= 2;
    }
    
    setTotalPrice(basePrice);
  }, [bookingData]);

  const updateBookingData = (updates: Partial<BookingData>) => {
    setBookingData(prev => ({ ...prev, ...updates }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to checkout page
    if (onBookNow) {
      onBookNow(bookingData);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Location Selection Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Your Journey</h3>
        </div>

        {/* Location Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LocationSelector
            value={bookingData.fromLocation}
            onChange={(fromLocation) => updateBookingData({ fromLocation })}
            label="From"
            placeholder="Select departure location"
            locations={getFromLocations()}
          />
          <LocationSelector
            value={bookingData.toLocation}
            onChange={(toLocation) => updateBookingData({ toLocation })}
            label="To"
            placeholder="Select destination"
            locations={getToLocations()}
          />
        </div>

        {/* Trip Type Selection */}
        <TripTypeSelector
          value={bookingData.tripType}
          onChange={(tripType) => updateBookingData({ tripType })}
        />

        {/* Date and Time Selection */}
        <DateTimePicker
          tripType={bookingData.tripType}
          fromLocation={bookingData.fromLocation}
          departureDate={bookingData.departureDate}
          departureTime={bookingData.departureTime}
          returnDate={bookingData.returnDate}
          returnTime={bookingData.returnTime}
          onChange={(dateTimeData) => updateBookingData(dateTimeData)}
        />

        {/* Passenger Selection */}
        <PassengerSelector
          passengers={bookingData.passengers}
          onChange={(passengers) => updateBookingData({ passengers })}
        />

        {/* Additional Services */}
        <AdditionalServices
          additionalServices={bookingData.additionalServices}
          onChange={(additionalServices) => updateBookingData({ additionalServices })}
        />

        {/* Price Calculator */}
        <PriceCalculator totalPrice={totalPrice} />

        {/* Book Now Button */}
        <button
          type="submit"
          className="w-full bg-blue-800 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Book your Flybus ticket"
        >
          Book Now - {totalPrice.toLocaleString().replace(/,/g, '.')} ISK
        </button>
      </form>
    </div>
  );
};

export default BookingForm;