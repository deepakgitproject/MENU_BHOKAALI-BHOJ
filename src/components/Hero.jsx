import React from 'react';
import { Phone, Clock, ShoppingBag, Sparkles, ChevronDown, Flame } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import heroImage from '../assets/images/hero-banner.jpg';

export default function Hero() {
  const scrollToMenu = () => {
    const element = document.getElementById('menu-container');
    if (element) {
      const yOffset = -110;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            {/* Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-900 border border-orange-200">
                <Clock className="w-3.5 h-3.5 text-orange-700" />
                {RESTAURANT_INFO.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200">
                <TruckIcon className="w-3.5 h-3.5 text-stone-600" />
                {RESTAURANT_INFO.deliveryNote}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 font-serif tracking-tight leading-[1.15]">
                {RESTAURANT_INFO.name}
              </h1>
              <p className="text-xl sm:text-2xl text-orange-800 font-serif italic font-medium">
                "{RESTAURANT_INFO.tagline}"
              </p>
            </div>

            {/* Paragraph Subtext */}
            <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Explore our handcrafted selection of authentic Indian, Mughlai tandoor, street-style Chinese, Hyderabadi biryanis, hot rolls, shakes and delicious starters. Made hot & fresh to order.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-orange-700 hover:bg-orange-800 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Explore Menu</span>
                <ChevronDown className="w-4 h-4 ml-1 opacity-80" />
              </button>

              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-stone-900 hover:bg-stone-800 text-white font-medium px-6 py-3.5 rounded-xl transition-all shadow-sm"
              >
                <Phone className="w-4 h-4 text-orange-400" />
                <span>Call to Order</span>
              </a>
            </div>

            {/* Quick Stats Bar */}
            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-center lg:justify-start gap-6 text-xs text-stone-600">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-stone-900 text-sm">Min Order:</span> {RESTAURANT_INFO.minOrder}
              </div>
              <div className="h-4 w-px bg-stone-300"></div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-stone-900 text-sm">Cuisines:</span> Indian, Chinese, Mughlai, Biryani
              </div>
            </div>

          </div>

          {/* Right Image Banner Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-3xl blur-md opacity-25"></div>

              {/* Card Container */}
              <div className="relative rounded-2xl overflow-hidden bg-stone-900 shadow-2xl border border-stone-800">
                <img
                  src={heroImage}
                  alt="Bhokaali Bhoj Signature Tandoori & Biryani Spread"
                  className="w-full h-[280px] sm:h-[340px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-orange-600 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                      Chef Special
                    </span>
                    <span className="text-xs text-stone-300 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-orange-400 inline" /> Tandoori & Biryani
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-serif">
                    Smoky Tandoori & Hyderabadi Dum Biryani
                  </h3>
                  <p className="text-xs text-stone-300 mt-1 line-clamp-1">
                    Prepared daily with freshly ground spices and authentic clay oven techniques.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function TruckIcon(props) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
