import React from 'react';
import { Phone, Clock, ShoppingBag, MessageCircle, MapPin, Truck, ShieldCheck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export default function DeliverySection() {
  return (
    <section id="delivery-contact" className="my-16 scroll-mt-28">
      <div className="relative overflow-hidden bg-stone-900 rounded-3xl text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-stone-800">
        
        {/* Background Subtle Accent Gradients */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Info Header */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 bg-orange-950/80 border border-orange-700/60 text-orange-400 text-xs font-semibold px-3 py-1 rounded-full">
              <Truck className="w-3.5 h-3.5" />
              <span>{RESTAURANT_INFO.deliveryNote}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-white tracking-tight">
              Hungry? Order Direct For Fast Home Delivery
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              We serve hot & delicious Indian, Mughlai, Chinese, and Biryani delicacies late into the night. Fresh ingredients, generous portions, delivered straight to your doorstep.
            </p>

            {/* Delivery Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left">
              
              <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/60">
                <div className="text-orange-400 font-bold text-base sm:text-lg flex items-center gap-1.5 mb-1">
                  <Clock className="w-4 h-4" /> Full Night Open
                </div>
                <div className="text-xs text-stone-400">Late night & 24/7 delivery available</div>
              </div>

              <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/60">
                <div className="text-emerald-400 font-bold text-base sm:text-lg flex items-center gap-1.5 mb-1">
                  <Truck className="w-4 h-4" /> Free Delivery
                </div>
                <div className="text-xs text-stone-400">Free delivery on orders above ₹150</div>
              </div>

              <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/60">
                <div className="text-amber-400 font-bold text-base sm:text-lg flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-4 h-4" /> Fresh & Safe
                </div>
                <div className="text-xs text-stone-400">Hygienically prepared & packed</div>
              </div>

            </div>

          </div>

          {/* Action Box */}
          <div className="lg:col-span-5">
            <div className="bg-stone-800/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-stone-700/80 space-y-5 text-center shadow-xl">
              
              <div className="space-y-1">
                <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest block">
                  Quick Phone Order
                </span>
                <a 
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="text-2xl sm:text-3xl font-black text-white hover:text-orange-400 transition-colors block font-mono"
                >
                  {RESTAURANT_INFO.phone}
                </a>
                <span className="text-xs text-stone-400 block">Minimum Order Value: {RESTAURANT_INFO.minOrder}</span>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-4 rounded-xl text-base shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Phone className="w-5 h-5 fill-white/20" />
                  <span>Call to Order Now</span>
                </a>

                <a
                  href={`https://wa.me/${RESTAURANT_INFO.phoneRaw.replace('+', '')}?text=Hello%20Bhokaali%20Bhoj!%20I%20would%20like%20to%20place%20an%20order.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 text-[11px] text-stone-400 flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-stone-500" />
                <span>Fast local delivery direct from kitchen</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
