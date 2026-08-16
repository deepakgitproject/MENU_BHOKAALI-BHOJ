import React from 'react';
import { X, ShoppingBag, ArrowRight, Trash2, CheckCircle2, Utensils } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import CheckoutForm from './CheckoutForm';
import OrderReview from './OrderReview';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    checkoutStep,
    setCheckoutStep,
    totalItems,
    subtotal,
    deliveryFee,
    distanceCharge,
    totalAmount,
    isFreeDelivery,
    amountNeededForFreeDelivery,
    updateQuantity,
    removeFromCart,
    clearCart,
    startNewOrder,
  } = useCart();

  if (!isCartOpen) return null;

  const handleBrowseMenu = () => {
    closeCart();
    const menuContainer = document.getElementById('menu-container');
    if (menuContainer) {
      const yOffset = -120;
      const y = menuContainer.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Dark Overlay Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col z-10 overflow-hidden animate-slideLeft">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-stone-200 flex items-center justify-between shadow-xs shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-stone-900 leading-tight">
                {checkoutStep === 'cart' && 'Your Order'}
                {checkoutStep === 'details' && 'Delivery Details'}
                {checkoutStep === 'review' && 'Review Order'}
                {checkoutStep === 'whatsapp_sent' && 'Order Placed'}
              </h2>
              <p className="text-[11px] text-stone-500 font-medium">
                {checkoutStep === 'cart' && `${totalItems} ${totalItems === 1 ? 'item' : 'items'} in cart`}
                {checkoutStep === 'details' && 'Step 2 of 3'}
                {checkoutStep === 'review' && 'Step 3 of 3'}
                {checkoutStep === 'whatsapp_sent' && 'Sent to WhatsApp'}
              </p>
            </div>
          </div>

          <button
            onClick={closeCart}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 active:scale-95 transition-all"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          
          {/* STEP 1: CART LIST & EMPTY STATE */}
          {checkoutStep === 'cart' && (
            <>
              {cart.length === 0 ? (
                /* Beautiful Empty State */
                <div className="text-center py-16 px-4 space-y-4 my-auto flex flex-col items-center justify-center h-full">
                  <div className="w-20 h-20 bg-orange-100/70 text-orange-700 rounded-full flex items-center justify-center shadow-inner">
                    <Utensils className="w-10 h-10" />
                  </div>
                  <div className="space-y-1.5 max-w-xs">
                    <h3 className="font-serif font-bold text-xl text-stone-900">
                      Your cart is empty.
                    </h3>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Explore our delicious menu and add something to your order.
                    </p>
                  </div>
                  <button
                    onClick={handleBrowseMenu}
                    className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md active:scale-95 mt-2"
                  >
                    <span>Browse Menu</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                      Selected Dishes
                    </span>
                    <button
                      onClick={clearCart}
                      className="text-xs text-stone-400 hover:text-rose-600 font-medium transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear All</span>
                    </button>
                  </div>

                  {cart.map((item) => (
                    <CartItem
                      key={item.cartId}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* STEP 2: CUSTOMER DETAILS FORM */}
          {checkoutStep === 'details' && (
            <CheckoutForm
              onBack={() => setCheckoutStep('cart')}
              onContinue={() => setCheckoutStep('review')}
            />
          )}

          {/* STEP 3: ORDER REVIEW */}
          {checkoutStep === 'review' && (
            <OrderReview
              onBack={() => setCheckoutStep('details')}
              onWhatsAppOrderSent={() => setCheckoutStep('whatsapp_sent')}
            />
          )}

          {/* STEP 4: WHATSAPP SENT CONFIRMATION */}
          {checkoutStep === 'whatsapp_sent' && (
            <div className="text-center py-12 px-4 space-y-5 my-auto flex flex-col items-center justify-center h-full">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2 max-w-xs">
                <h3 className="font-serif font-bold text-xl text-stone-900">
                  Order Message Ready!
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-medium">
                  Your order message is ready in WhatsApp.
                </p>
                <p className="text-[11px] text-stone-500 italic">
                  Tap send in WhatsApp to finalize your delivery order with Bhokaali Bhoj.
                </p>
              </div>

              <button
                onClick={startNewOrder}
                className="w-full max-w-xs flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition-all mt-4"
              >
                <span>Start New Order</span>
              </button>
            </div>
          )}

        </div>

        {/* Drawer Sticky Footer for Step 1 (Cart view) */}
        {checkoutStep === 'cart' && cart.length > 0 && (
          <div className="bg-white border-t border-stone-200 shadow-lg shrink-0">

            {/* Free delivery nudge banner */}
            {!isFreeDelivery && (
              <div className="px-4 pt-3">
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs flex items-center gap-2">
                  <span className="text-lg">🚚</span>
                  <p className="text-amber-900 font-medium leading-snug">
                    Add <span className="font-extrabold text-amber-700">₹{amountNeededForFreeDelivery}</span> more to get <span className="font-extrabold text-emerald-700">FREE delivery!</span>
                  </p>
                </div>
              </div>
            )}

            <div className="p-4 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-800">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-stone-600">
                  <span>Home Delivery</span>
                  {isFreeDelivery ? (
                    <span className="font-semibold text-emerald-700">FREE</span>
                  ) : (
                    <span className="font-semibold text-orange-700">+₹{deliveryFee}</span>
                  )}
                </div>
                {distanceCharge > 0 && (
                  <div className="flex items-center justify-between text-amber-800 font-medium">
                    <span>Distance Surcharge (2-5km)</span>
                    <span className="font-semibold text-orange-700">+₹{distanceCharge}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-sm sm:text-base font-extrabold text-stone-900">
                  <span>Total Amount</span>
                  <span className="text-orange-700 text-lg sm:text-xl">₹{totalAmount}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep('details')}
                className="w-full flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition-all"
              >
                <span>Proceed to Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
