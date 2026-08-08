import React, { useState } from 'react';
import { User, Phone, MapPin, FileText, ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CheckoutForm({ onBack, onContinue }) {
  const { customer, updateCustomerDetails, totalAmount } = useCart();

  const [formData, setFormData] = useState({
    name: customer.name || '',
    phone: customer.phone || '',
    address: customer.address || '',
    instructions: customer.instructions || '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    const cleanPhone = formData.phone.replace(/[\s\-\+\(\)]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone) && cleanPhone.length !== 10) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Please enter your delivery address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      updateCustomerDetails(formData);
      onContinue();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-stone-900">
      
      {/* Step Header */}
      <div className="bg-orange-50 border border-orange-200/80 rounded-xl p-3.5 flex items-center justify-between">
        <div>
          <h3 className="font-bold font-serif text-base text-stone-900">
            Complete Your Order
          </h3>
          <p className="text-xs text-stone-600">
            Enter your details for fast delivery confirmation
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">Total</span>
          <span className="text-lg font-extrabold text-orange-700">₹{totalAmount}</span>
        </div>
      </div>

      {/* Full Name */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-orange-700" />
          Full Name <span className="text-rose-600">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g. Deepak Kumar"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none ${
            errors.name
              ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
              : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
          }`}
        />
        {errors.name && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-orange-700" />
          Phone Number <span className="text-rose-600">*</span>
        </label>
        <div className="relative">
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="e.g. 9876543210"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none ${
              errors.phone
                ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
                : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
            }`}
          />
        </div>
        {errors.phone && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Delivery Address */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-orange-700" />
          Delivery Address <span className="text-rose-600">*</span>
        </label>
        <textarea
          rows={3}
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          placeholder="Enter house no, street, landmark, area details..."
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none resize-none ${
            errors.address
              ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
              : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
          }`}
        />
        {errors.address && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.address}</span>
          </p>
        )}
      </div>

      {/* Special Instructions */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-stone-500" />
          Special Instructions <span className="text-stone-400 font-normal lowercase">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.instructions}
          onChange={(e) => handleChange('instructions', e.target.value)}
          placeholder="e.g. Extra green chutney, make it less spicy"
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white text-sm outline-none transition-all"
        />
      </div>

      {/* Action Buttons */}
      <div className="pt-3 grid grid-cols-2 gap-3 border-t border-stone-200">
        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm active:scale-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </button>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-1.5 bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition-all"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </form>
  );
}
