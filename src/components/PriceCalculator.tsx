import React from 'react';
import { CreditCard } from 'lucide-react';

interface PriceCalculatorProps {
  totalPrice: number;
}

const PriceCalculator: React.FC<PriceCalculatorProps> = ({ totalPrice }) => {
  return (
    <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CreditCard className="h-6 w-6 text-blue-800" aria-hidden="true" />
          <span className="text-lg font-semibold text-gray-900">Total Price</span>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-800">
            {totalPrice.toLocaleString().replace(/,/g, '.')} ISK
          </div>
          <div className="text-sm text-gray-600">
            All taxes included
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceCalculator;