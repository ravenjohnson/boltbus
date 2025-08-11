import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface DateTimePickerProps {
  tripType: 'one-way' | 'round-trip' | 'reverse';
  fromLocation: string;
  departureDate: string;
  departureTime: string;
  returnDate: string;
  returnTime: string;
  onChange: (data: {
    departureDate?: string;
    departureTime?: string;
    returnDate?: string;
    returnTime?: string;
  }) => void;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  tripType,
  fromLocation,
  departureDate,
  departureTime,
  returnDate,
  returnTime,
  onChange,
}) => {
  // Generate time options from 06:00 to 24:00
  const timeOptions = [];
  for (let hour = 6; hour <= 24; hour++) {
    const timeString = `${hour.toString().padStart(2, '0')}:00`;
    timeOptions.push(timeString);
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  // Check if departing from airport (flexible time)
  const isDepartingFromAirport = fromLocation === 'kef-airport';

  const getDepartureLabel = () => {
    if (tripType === 'reverse') {
      return 'Departure from Reykjavík';
    }
    return 'Departure from Airport';
  };

  const getReturnLabel = () => {
    if (tripType === 'reverse') {
      return 'Return to Reykjavík';
    }
    return 'Return to Airport';
  };

  return (
    <div className="space-y-6">
      {/* Departure Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="departure-date" className="block text-sm font-medium text-gray-700 mb-2">
            Departure Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
            <input
              id="departure-date"
              type="date"
              value={departureDate}
              min={today}
              onChange={(e) => onChange({ departureDate: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
              required
              aria-label="Select departure date"
            />
          </div>
        </div>

        <div>
          <label htmlFor="departure-time" className="block text-sm font-medium text-gray-700 mb-2">
            Departure Time
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
            <select
              id="departure-time"
              value={departureTime}
              onChange={(e) => onChange({ departureTime: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 appearance-none bg-white"
              required={!isDepartingFromAirport}
              aria-label="Select departure time"
              disabled={isDepartingFromAirport}
            >
              <option value="">
                {isDepartingFromAirport ? "Flexible departure time" : "Select time"}
              </option>
              {timeOptions.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
          {isDepartingFromAirport && (
            <p className="text-sm text-blue-600 mt-1">
              Shuttles depart regularly from the airport - no specific time needed
            </p>
          )}
        </div>
      </div>

      {/* Return Date & Time (only for round trips) */}
      {tripType === 'round-trip' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
          <div>
            <label htmlFor="return-date" className="block text-sm font-medium text-gray-700 mb-2">
              {getReturnLabel()} - Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
              <input
                id="return-date"
                type="date"
                value={returnDate}
                min={departureDate || today}
                onChange={(e) => onChange({ returnDate: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                required
                aria-label="Select return date"
              />
            </div>
          </div>

          <div>
            <label htmlFor="return-time" className="block text-sm font-medium text-gray-700 mb-2">
              {getReturnLabel()} - Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
              <select
                id="return-time"
                value={returnTime}
                onChange={(e) => onChange({ returnTime: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 appearance-none bg-white"
                required
                aria-label="Select return time"
              >
                <option value="">Select time</option>
                {timeOptions.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateTimePicker;