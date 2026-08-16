import React from 'react';
import { Phone, Utensils, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-10 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-800 text-center md:text-left">
          
          {/* Brand */}
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start space-x-2.5">
              <img 
                src={RESTAURANT_INFO.logoUrl} 
                alt={RESTAURANT_INFO.name}
                className="w-7 h-7 rounded-lg object-contain"
              />
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-xs text-orange-400 font-serif italic">
              "{RESTAURANT_INFO.tagline}"
            </p>
          </div>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <div className="bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{RESTAURANT_INFO.badge}</span>
            </div>

            <div className="bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800">
              <span>{RESTAURANT_INFO.deliveryNote}</span>
            </div>

            <div className="bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800">
              <span>Min Order: {RESTAURANT_INFO.minOrder}</span>
            </div>
          </div>

          {/* Phone Action */}
          <div>
            <a 
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="inline-flex items-center space-x-2 text-white font-mono font-bold text-base hover:text-orange-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-orange-500" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
          </div>

        </div>

        {/* Bottom Legal / Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.fullName}. All rights reserved.</p>
          <p className="text-[11px]">Digital Menu & QR Code Ordering System</p>
        </div>

      </div>
    </footer>
  );
}
