import React, { useState } from 'react';
import { 
  CreditCard, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Package, 
  Bike,
  Gift,
  Tag,
  Mail,
  User,
  Lock,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { BookingData } from './BookingForm';

interface CheckoutPageProps {
  bookingData?: BookingData;
  onBack?: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ bookingData, onBack }) => {
  // Form state management
  const [formData, setFormData] = useState({
    primaryContactName: '',
    primaryContactEmail: '',
    useDifferentPaymentContact: false,
    paymentContactName: '',
    paymentContactEmail: '',
    paymentMethod: 'creditCard',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    cardholderName: '',
    couponCode: '',
    giftCardCode: '',
    agreeToTerms: false
  });

  const [appliedDiscount, setAppliedDiscount] = useState<{
    type: 'coupon' | 'giftCard' | null;
    amount: number;
    code: string;
  }>({ type: null, amount: 0, code: '' });

  const [giftCardBalance, setGiftCardBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // All available locations with proper structure (same as BookingForm)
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

  // Helper function to get location name by ID
  const getLocationName = (locationId: string) => {
    const location = allLocations.find(loc => loc.id === locationId);
    return location ? location.name : locationId;
  };

  // Calculate pricing based on actual booking data
  const calculatePricing = () => {
    if (!bookingData) return { adults: 0, children: 0, bikes: 0, other: 0, subtotal: 0 };

    const multiplier = bookingData.tripType === 'round-trip' ? 2 : 1;
    
    const adults = bookingData.passengers.adults * 3990 * multiplier;
    const children = bookingData.passengers.children6to15 * 2000 * multiplier;
    const carSeats = bookingData.passengers.carSeats * 1200 * multiplier;
    const bikes = bookingData.additionalServices.enabled ? bookingData.additionalServices.bikes * 1500 * multiplier : 0;
    const other = bookingData.additionalServices.enabled ? bookingData.additionalServices.other * 2500 * multiplier : 0;
    
    const subtotal = adults + children + carSeats + bikes + other;
    
    return { adults, children, carSeats, bikes, other, subtotal };
  };

  const pricing = calculatePricing();
  const finalTotal = pricing.subtotal - appliedDiscount.amount;

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.primaryContactName.trim()) {
      newErrors.primaryContactName = 'Primary contact name is required';
    }

    if (!formData.primaryContactEmail.trim()) {
      newErrors.primaryContactEmail = 'Primary contact email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.primaryContactEmail)) {
      newErrors.primaryContactEmail = 'Please enter a valid email address';
    }

    if (formData.useDifferentPaymentContact) {
      if (!formData.paymentContactName.trim()) {
        newErrors.paymentContactName = 'Payment contact name is required';
      }
      if (!formData.paymentContactEmail.trim()) {
        newErrors.paymentContactEmail = 'Payment contact email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.paymentContactEmail)) {
        newErrors.paymentContactEmail = 'Please enter a valid email address';
      }
    }

    if (formData.paymentMethod === 'creditCard') {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      }
      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
      }
      if (!formData.cvc.trim()) {
        newErrors.cvc = 'CVC is required';
      }
      if (!formData.cardholderName.trim()) {
        newErrors.cardholderName = 'Cardholder name is required';
      }
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleApplyCoupon = () => {
    if (!formData.couponCode.trim()) return;
    
    // Mock coupon validation
    const mockCoupons = {
      'SAVE10': 1000,
      'WELCOME': 1500,
      'STUDENT': 2000
    };

    const discount = mockCoupons[formData.couponCode.toUpperCase() as keyof typeof mockCoupons];
    if (discount) {
      setAppliedDiscount({
        type: 'coupon',
        amount: discount,
        code: formData.couponCode.toUpperCase()
      });
    } else {
      setErrors(prev => ({ ...prev, couponCode: 'Invalid coupon code' }));
    }
  };

  const handleApplyGiftCard = () => {
    if (!formData.giftCardCode.trim()) return;
    
    // Mock gift card validation
    const mockBalance = 5000;
    setGiftCardBalance(mockBalance);
    
    const discountAmount = Math.min(mockBalance, finalTotal);
    setAppliedDiscount({
      type: 'giftCard',
      amount: discountAmount,
      code: formData.giftCardCode.toUpperCase()
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Mock payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Payment successful! (This is a demo - no actual payment was processed)');
    } catch (error) {
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading or error state if no booking data
  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">No Booking Data</h1>
            <p className="text-gray-600 mb-8">Please go back and complete your booking selection.</p>
            {onBack && (
              <button
                onClick={onBack}
                className="bg-blue-800 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
              >
                ← Back to Booking
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Complete Your Booking</h1>
              <p className="text-gray-600 mt-2">Review your details and complete your payment</p>
            </div>
            {onBack && (
              <button
                onClick={onBack}
                className="text-blue-800 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                ← Back to Booking
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <User className="h-5 w-5 mr-2 text-blue-800" />
                Contact Information
              </h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="primaryContactName" className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Contact Name *
                    </label>
                    <input
                      id="primaryContactName"
                      type="text"
                      value={formData.primaryContactName}
                      onChange={(e) => updateFormData('primaryContactName', e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                        errors.primaryContactName ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                      }`}
                      placeholder="Enter your full name"
                      required
                    />
                    {errors.primaryContactName && (
                      <p className="text-red-600 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.primaryContactName}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="primaryContactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Contact Email *
                    </label>
                    <input
                      id="primaryContactEmail"
                      type="email"
                      value={formData.primaryContactEmail}
                      onChange={(e) => updateFormData('primaryContactEmail', e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                        errors.primaryContactEmail ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                      }`}
                      placeholder="Enter your email address"
                      required
                    />
                    {errors.primaryContactEmail && (
                      <p className="text-red-600 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.primaryContactEmail}
                      </p>
                    )}
                  </div>
                </div>

                {/* Use Different Payment Contact */}
                <div className="pt-4 border-t border-gray-200">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.useDifferentPaymentContact}
                      onChange={(e) => updateFormData('useDifferentPaymentContact', e.target.checked)}
                      className="w-5 h-5 text-blue-800 border-2 border-gray-300 rounded focus:ring-blue-300 focus:ring-2"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Use different contact for payment
                    </span>
                  </label>
                </div>

                {/* Payment Contact Fields */}
                {formData.useDifferentPaymentContact && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <label htmlFor="paymentContactName" className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Contact Name *
                      </label>
                      <input
                        id="paymentContactName"
                        type="text"
                        value={formData.paymentContactName}
                        onChange={(e) => updateFormData('paymentContactName', e.target.value)}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                          errors.paymentContactName ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                        }`}
                        placeholder="Enter payment contact name"
                        required
                      />
                      {errors.paymentContactName && (
                        <p className="text-red-600 text-sm mt-1 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.paymentContactName}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="paymentContactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Contact Email *
                      </label>
                      <input
                        id="paymentContactEmail"
                        type="email"
                        value={formData.paymentContactEmail}
                        onChange={(e) => updateFormData('paymentContactEmail', e.target.value)}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                          errors.paymentContactEmail ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                        }`}
                        placeholder="Enter payment contact email"
                        required
                      />
                      {errors.paymentContactEmail && (
                        <p className="text-red-600 text-sm mt-1 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.paymentContactEmail}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Discount and Payment Options */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Tag className="h-5 w-5 mr-2 text-blue-800" />
                Discounts & Gift Cards
              </h2>
              
              <div className="space-y-6">
                {/* Coupon Code */}
                <div>
                  <label htmlFor="couponCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Coupon Code
                  </label>
                  <div className="flex space-x-3">
                    <input
                      id="couponCode"
                      type="text"
                      value={formData.couponCode}
                      onChange={(e) => updateFormData('couponCode', e.target.value.toUpperCase())}
                      className={`flex-1 px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                        errors.couponCode ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                      }`}
                      placeholder="Enter coupon code"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-6 py-3 bg-blue-800 text-white rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                    >
                      Apply
                    </button>
                  </div>
                  {errors.couponCode && (
                    <p className="text-red-600 text-sm mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.couponCode}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    Try: SAVE10, WELCOME, or STUDENT
                  </p>
                </div>

                {/* Gift Card */}
                <div>
                  <label htmlFor="giftCardCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Gift Card
                  </label>
                  <div className="flex space-x-3">
                    <input
                      id="giftCardCode"
                      type="text"
                      value={formData.giftCardCode}
                      onChange={(e) => updateFormData('giftCardCode', e.target.value.toUpperCase())}
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200"
                      placeholder="Enter gift card code"
                    />
                    <button
                      type="button"
                      onClick={handleApplyGiftCard}
                      className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-200"
                    >
                      Apply
                    </button>
                  </div>
                  {giftCardBalance > 0 && (
                    <p className="text-green-600 text-sm mt-1 flex items-center">
                      <Gift className="h-4 w-4 mr-1" />
                      Gift card balance: {giftCardBalance.toLocaleString()} ISK
                    </p>
                  )}
                </div>

                {/* Applied Discount */}
                {appliedDiscount.type && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        <span className="text-green-800 font-medium">
                          {appliedDiscount.type === 'coupon' ? 'Coupon' : 'Gift Card'} Applied: {appliedDiscount.code}
                        </span>
                      </div>
                      <span className="text-green-800 font-bold">
                        -{appliedDiscount.amount.toLocaleString()} ISK
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <CreditCard className="h-5 w-5 mr-2 text-blue-800" />
                Payment Method
              </h2>
              
              {/* Payment Method Selection */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-300 transition-colors duration-200">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="creditCard"
                        checked={formData.paymentMethod === 'creditCard'}
                        onChange={(e) => updateFormData('paymentMethod', e.target.value)}
                        className="w-5 h-5 text-blue-800 border-2 border-gray-300 focus:ring-blue-300 focus:ring-2"
                      />
                      <CreditCard className="h-5 w-5 mx-3 text-gray-600" />
                      <span className="font-medium text-gray-900">Credit Card</span>
                    </label>
                    
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-300 transition-colors duration-200">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="applePay"
                        checked={formData.paymentMethod === 'applePay'}
                        onChange={(e) => updateFormData('paymentMethod', e.target.value)}
                        className="w-5 h-5 text-blue-800 border-2 border-gray-300 focus:ring-blue-300 focus:ring-2"
                      />
                      <div className="w-5 h-5 mx-3 bg-black rounded text-white text-xs flex items-center justify-center font-bold">
                        
                      </div>
                      <span className="font-medium text-gray-900">Apple Pay</span>
                    </label>
                  
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-300 transition-colors duration-200">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="alipay"
                        checked={formData.paymentMethod === 'alipay'}
                        onChange={(e) => updateFormData('paymentMethod', e.target.value)}
                        className="w-5 h-5 text-blue-800 border-2 border-gray-300 focus:ring-blue-300 focus:ring-2"
                      />
                      <div className="w-5 h-5 mx-3 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">
                        A
                      </div>
                      <span className="font-medium text-gray-900">Alipay</span>
                    </label>
                </div>
              </div>

              {/* Credit Card Form */}
              {formData.paymentMethod === 'creditCard' && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="cardholderName" className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      id="cardholderName"
                      type="text"
                      value={formData.cardholderName}
                      onChange={(e) => updateFormData('cardholderName', e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                        errors.cardholderName ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                      }`}
                      placeholder="Name as it appears on card"
                      required
                    />
                    {errors.cardholderName && (
                      <p className="text-red-600 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.cardholderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number *
                    </label>
                    <input
                      id="cardNumber"
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) => updateFormData('cardNumber', e.target.value)}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                        errors.cardNumber ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                      }`}
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                    {errors.cardNumber && (
                      <p className="text-red-600 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        id="expiryDate"
                        type="text"
                        value={formData.expiryDate}
                        onChange={(e) => updateFormData('expiryDate', e.target.value)}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                          errors.expiryDate ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                        }`}
                        placeholder="MM/YY"
                        required
                      />
                      {errors.expiryDate && (
                        <p className="text-red-600 text-sm mt-1 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.expiryDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cvc" className="block text-sm font-medium text-gray-700 mb-2">
                        CVC *
                      </label>
                      <input
                        id="cvc"
                        type="text"
                        value={formData.cvc}
                        onChange={(e) => updateFormData('cvc', e.target.value)}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 ${
                          errors.cvc ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-800'
                        }`}
                        placeholder="123"
                        required
                      />
                      {errors.cvc && (
                        <p className="text-red-600 text-sm mt-1 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.cvc}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Apple Pay */}
              {formData.paymentMethod === 'applePay' && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">🍎</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Pay with Apple Pay</h3>
                  <p className="text-gray-600">
                    Use Touch ID or Face ID to complete your payment securely with Apple Pay.
                  </p>
                </div>
              )}

              {/* Alipay */}
              {formData.paymentMethod === 'alipay' && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">A</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Pay with Alipay</h3>
                  <p className="text-gray-600">
                    You will be redirected to Alipay to complete your payment securely.
                  </p>
                </div>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) => updateFormData('agreeToTerms', e.target.checked)}
                  className={`w-5 h-5 text-blue-800 border-2 rounded focus:ring-blue-300 focus:ring-2 mt-0.5 ${
                    errors.agreeToTerms ? 'border-red-300' : 'border-gray-300'
                  }`}
                  required
                />
                <div className="text-sm text-gray-700">
                  I agree to the{' '}
                  <a href="#terms" className="text-blue-800 hover:text-blue-600 underline">
                    Terms and Conditions
                  </a>{' '}
                  and{' '}
                  <a href="#privacy" className="text-blue-800 hover:text-blue-600 underline">
                    Privacy Policy
                  </a>
                  *
                </div>
              </label>
              {errors.agreeToTerms && (
                <p className="text-red-600 text-sm mt-2 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.agreeToTerms}
                </p>
              )}
            </div>
          </div>

          {/* Sidebar - Purchase Overview */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Booking Summary</h2>
              
              {/* Journey Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-blue-800 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">{getLocationName(bookingData.fromLocation)}</div>
                    <div className="text-sm text-gray-500">to</div>
                    <div className="font-medium text-gray-900">{getLocationName(bookingData.toLocation)}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-blue-800" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {bookingData.departureDate ? new Date(bookingData.departureDate).toLocaleDateString() : 'Date not selected'}
                      {bookingData.departureTime && ` at ${bookingData.departureTime}`}
                    </div>
                    <div className="text-sm text-gray-500">Departure</div>
                  </div>
                </div>

                {bookingData.tripType === 'round-trip' && (
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">
                        {bookingData.returnDate ? new Date(bookingData.returnDate).toLocaleDateString() : 'Date not selected'}
                        {bookingData.returnTime && ` at ${bookingData.returnTime}`}
                      </div>
                      <div className="text-sm text-gray-500">Return</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Passengers */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Users className="h-5 w-5 text-blue-800" />
                  <span className="font-medium text-gray-900">Passengers</span>
                </div>
                <div className="space-y-2 text-sm">
                  {bookingData.passengers.adults > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">{bookingData.passengers.adults} Adults</span>
                      <span className="font-medium">{pricing.adults.toLocaleString().replace(/,/g, '.')} ISK</span>
                    </div>
                  )}
                  {bookingData.passengers.children6to15 > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">{bookingData.passengers.children6to15} Children (6-15)</span>
                      <span className="font-medium">{pricing.children.toLocaleString().replace(/,/g, '.')} ISK</span>
                    </div>
                  )}
                  {bookingData.passengers.children1to5 > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">{bookingData.passengers.children1to5} Young Children (1-5)</span>
                      <span className="font-medium">Free</span>
                    </div>
                  )}
                  {bookingData.passengers.carSeats > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">{bookingData.passengers.carSeats} Car Seats</span>
                      <span className="font-medium">{pricing.carSeats.toLocaleString().replace(/,/g, '.')} ISK</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Services */}
              {bookingData.additionalServices.enabled && (bookingData.additionalServices.bikes > 0 || bookingData.additionalServices.other > 0) && (
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Package className="h-5 w-5 text-blue-800" />
                    <span className="font-medium text-gray-900">Additional Services</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    {bookingData.additionalServices.bikes > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 flex items-center">
                          <Bike className="h-4 w-4 mr-1" />
                          {bookingData.additionalServices.bikes} Bikes
                        </span>
                        <span className="font-medium">{pricing.bikes.toLocaleString().replace(/,/g, '.')} ISK</span>
                      </div>
                    )}
                    {bookingData.additionalServices.other > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 flex items-center">
                          <Package className="h-4 w-4 mr-1" />
                          {bookingData.additionalServices.other} Other Equipment
                        </span>
                        <span className="font-medium">{pricing.other.toLocaleString().replace(/,/g, '.')} ISK</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Pricing Breakdown */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{pricing.subtotal.toLocaleString().replace(/,/g, '.')} ISK</span>
                </div>
                
                {appliedDiscount.amount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount ({appliedDiscount.code})</span>
                    <span>-{appliedDiscount.amount.toLocaleString().replace(/,/g, '.')} ISK</span>
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{finalTotal.toLocaleString().replace(/,/g, '.')} ISK</span>
                  </div>
                </div>
              </div>

              {/* Pay Now Button */}
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full mt-6 bg-blue-800 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="h-5 w-5 mr-2" />
                    Pay Now - {finalTotal.toLocaleString().replace(/,/g, '.')} ISK
                  </>
                )}
              </button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  🔒 Your payment information is secure and encrypted
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;