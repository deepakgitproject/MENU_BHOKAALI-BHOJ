import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function MobileCartBar() {
  const { totalItems, totalAmount, openCart } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-gradient-to-t from-stone-950/80 to-transparent pointer-events-none">
      <button
        onClick={openCart}
        className="pointer-events-auto max-w-lg mx-auto w-full bg-stone-900 hover:bg-stone-800 text-white rounded-2xl p-3 sm:p-3.5 shadow-2xl flex items-center justify-between border border-orange-500/30 active:scale-[0.98] transition-all"
        aria-label={`View cart with ${totalItems} items totaling ₹${totalAmount}`}
      >
        {/* Left side: Icon + Items count + Total price */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-700 text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0 relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-stone-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-stone-900">
              {totalItems}
            </span>
          </div>

          <div className="text-left">
            <div className="text-xs text-stone-400 font-medium">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} in order
            </div>
            <div className="text-base font-extrabold text-amber-300 tracking-tight">
              ₹{totalAmount}
            </div>
          </div>
        </div>

        {/* Right side: View Cart CTA */}
        <div className="flex items-center gap-1.5 bg-orange-700 hover:bg-orange-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors">
          <span>View Cart</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </button>
    </div>
  );
}
