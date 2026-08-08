import React from 'react';
import { Search, Phone, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export default function MobileActionBar({ onSearchClick }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-stone-200/80 p-2.5 sm:p-3 shadow-floating pb-safe">
      <div className="flex items-center space-x-2 max-w-lg mx-auto">
        
        {/* Search Trigger */}
        <button
          onClick={onSearchClick}
          className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-2.5 px-3 rounded-xl border border-stone-300/70 text-xs sm:text-sm active:scale-95 transition-all min-h-[44px]"
        >
          <Search className="w-4 h-4 text-stone-600" />
          <span>Search</span>
        </button>

        {/* Call to Order */}
        <a
          href={`tel:${RESTAURANT_INFO.phoneRaw}`}
          className="flex-[1.4] inline-flex items-center justify-center space-x-1.5 bg-orange-700 hover:bg-orange-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition-all min-h-[44px]"
        >
          <Phone className="w-4 h-4 fill-white/20" />
          <span>Call to Order</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${RESTAURANT_INFO.phoneRaw.replace('+', '')}?text=Hello%20Bhokaali%20Bhoj!%20I%20would%20like%20to%20place%20an%20order.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow-md active:scale-95 transition-all min-h-[44px]"
          aria-label="WhatsApp Order"
          title="WhatsApp Order"
        >
          <MessageCircle className="w-4 h-4" />
        </a>

      </div>
    </div>
  );
}
