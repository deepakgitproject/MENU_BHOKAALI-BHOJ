import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateCartTotals } from '../utils/calculateCartTotal';

const CartContext = createContext();

const CART_STORAGE_KEY = 'bhokaali-bhoj-cart';
const CUSTOMER_STORAGE_KEY = 'bhokaali-bhoj-customer';

const DEFAULT_CUSTOMER = {
  name: '',
  phone: '',
  address: '',
  pincode: '',
  instructions: '',
  // Location enrichment fields
  coords: null,         // { lat, lng } from GPS | null
  locationMode: 'none', // 'none' | 'gps' | 'manual'
  distanceKm: null,     // computed distance in km | null
  distanceCharge: 0,    // 0 or 20 depending on distance
  mapsLink: null,       // google maps link when GPS used
};

export function CartProvider({ children }) {
  // 1. Hydrate cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (err) {
      console.error('Failed to parse cart from localStorage', err);
      return [];
    }
  });

  // 2. Hydrate customer details from localStorage
  const [customer, setCustomer] = useState(() => {
    try {
      const savedCustomer = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      return savedCustomer
        ? { ...DEFAULT_CUSTOMER, ...JSON.parse(savedCustomer) }
        : { ...DEFAULT_CUSTOMER };
    } catch (err) {
      console.error('Failed to parse customer details from localStorage', err);
      return { ...DEFAULT_CUSTOMER };
    }
  });

  // Drawer & checkout flow state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'details' | 'review' | 'whatsapp_sent'

  // Persist cart updates to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.error('Failed to save cart to localStorage', err);
    }
  }, [cart]);

  // Persist customer details to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch (err) {
      console.error('Failed to save customer details to localStorage', err);
    }
  }, [customer]);

  // Add item to cart (or increment quantity if already added)
  const addToCart = (item, selectedPrice, variantLabel = '') => {
    const numericPrice = typeof selectedPrice === 'number' ? selectedPrice : parseInt(selectedPrice, 10) || 0;
    const cartId = `${item.id}-${numericPrice}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((i) => i.cartId === cartId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      } else {
        return [
          ...prevCart,
          {
            cartId,
            id: item.id,
            name: item.name,
            price: numericPrice,
            quantity: 1,
            image: item.image,
            veg: item.veg,
            variantLabel: variantLabel || '',
          },
        ];
      }
    });
  };

  // Update item quantity by delta (+1 or -1)
  const updateQuantity = (cartId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Remove item entirely from cart
  const removeFromCart = (cartId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  // Clear cart contents
  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear cart storage', err);
    }
  };

  // Update customer information
  const updateCustomerDetails = (newDetails) => {
    setCustomer((prev) => ({
      ...prev,
      ...newDetails,
    }));
  };

  // Clear stored customer details
  const clearCustomerDetails = () => {
    setCustomer({ ...DEFAULT_CUSTOMER });
    try {
      localStorage.removeItem(CUSTOMER_STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear customer storage', err);
    }
  };

  const openCart = () => {
    if (checkoutStep === 'whatsapp_sent') {
      setCheckoutStep('cart');
    }
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Reset entire order flow after WhatsApp submission
  const startNewOrder = () => {
    clearCart();
    setCustomer((prev) => ({
      ...prev,
      instructions: '',
    }));
    setCheckoutStep('cart');
    setIsCartOpen(false);
  };

  const totals = calculateCartTotals(cart, customer.distanceCharge || 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        customer,
        isCartOpen,
        checkoutStep,
        totalItems: totals.totalItems,
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        distanceCharge: totals.distanceCharge,
        totalAmount: totals.totalAmount,
        isFreeDelivery: totals.isFreeDelivery,
        amountNeededForFreeDelivery: totals.amountNeededForFreeDelivery,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        updateCustomerDetails,
        clearCustomerDetails,
        openCart,
        closeCart,
        setCheckoutStep,
        startNewOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
