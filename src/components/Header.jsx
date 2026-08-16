import React, { useState, useEffect } from 'react';
import { Phone, Utensils, Clock, Menu as MenuIcon, X, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import CartButton from './CartButton';

export default function Header({ onSearchClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -120;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm py-2.5 sm:py-3 border-b border-stone-200/80' 
        : 'bg-[#FAF7F2] py-3 sm:py-4 border-b border-stone-200/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="cursor-pointer group flex items-center space-x-2.5 sm:space-x-3 active:scale-98 transition-transform"
          >
            <img 
              src={RESTAURANT_INFO.logoUrl} 
              alt={RESTAURANT_INFO.name}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-stone-900 block leading-tight">
                BHOKAALI BHOJ
              </span>
              <span className="text-[9px] sm:text-xs text-orange-700 font-semibold tracking-wider uppercase block">
                Digital Restaurant Menu
              </span>
            </div>
          </div>

          {/* Tablet & Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs lg:text-sm font-medium text-stone-700">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-orange-700 transition-colors py-2"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('popular-section')}
              className="hover:text-orange-700 transition-colors py-2"
            >
              Popular
            </button>
            <button 
              onClick={() => scrollToSection('menu-container')}
              className="hover:text-orange-700 transition-colors py-2"
            >
              Full Menu
            </button>
            <button 
              onClick={() => scrollToSection('delivery-contact')}
              className="hover:text-orange-700 transition-colors py-2"
            >
              Delivery Info
            </button>
          </nav>

          {/* Right Header Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Open Badge - Tablet & Desktop */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-medium text-[11px] lg:text-xs">{RESTAURANT_INFO.badge}</span>
            </div>

            {/* Cart Trigger Button */}
            <CartButton />

            {/* Header Direct Call Button */}
            <a 
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="hidden lg:inline-flex items-center justify-center space-x-1.5 bg-stone-900 hover:bg-stone-800 text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95 min-h-[38px]"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400 fill-orange-400/20" />
              <span>Call Now</span>
            </a>

            {/* Mobile Hamburger Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[40px] min-h-[40px] flex items-center justify-center text-stone-700 hover:text-stone-900 rounded-xl hover:bg-stone-200/60 active:scale-95 transition-all"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-stone-200 px-4 pt-3 pb-5 space-y-3 shadow-xl animate-fadeIn">
          <div className="flex items-center justify-between pb-2.5 border-b border-stone-200/60 text-xs text-stone-600">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <Clock className="w-3.5 h-3.5" /> {RESTAURANT_INFO.badge}
            </span>
            <span className="font-medium">Min Order: {RESTAURANT_INFO.minOrder}</span>
          </div>

          <div className="flex flex-col space-y-1 font-medium text-stone-800 text-sm">
            <button 
              onClick={() => scrollToSection('popular-section')}
              className="text-left py-2.5 px-3 hover:bg-stone-200/60 rounded-xl transition-colors flex items-center gap-2"
            >
              🔥 Popular Dishes
            </button>
            <button 
              onClick={() => scrollToSection('menu-container')}
              className="text-left py-2.5 px-3 hover:bg-stone-200/60 rounded-xl transition-colors flex items-center gap-2"
            >
              📖 Browse Full Menu
            </button>
            <button 
              onClick={() => scrollToSection('delivery-contact')}
              className="text-left py-2.5 px-3 hover:bg-stone-200/60 rounded-xl transition-colors flex items-center gap-2"
            >
              🚚 Delivery & Contact Info
            </button>
          </div>

          {/* Mobile Quick Action Buttons inside drawer */}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="flex items-center justify-center space-x-1.5 bg-orange-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
            <a
              href={`https://wa.me/${RESTAURANT_INFO.phoneRaw.replace('+', '')}?text=Hello%20Bhokaali%20Bhoj!`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-1.5 bg-emerald-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Order</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
