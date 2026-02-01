import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('romshaf-cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Cart load error:", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('romshaf-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const productId = String(product._id || product.id);
    
    setCart(prev => {
      const existing = prev.find(item => String(item.id) === productId);
      
      if (existing) {
        return prev.map(item =>
          String(item.id) === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      console.log(`Added ${product.name} to cart.`);
      return [...prev, { 
        ...product, 
        id: productId,
        _id: productId,
        quantity 
      }];
    });
  };

  const removeFromCart = (productId) => {
    const id = String(productId);
    setCart(prev => prev.filter(item => String(item.id) !== id));
  };

  const updateQuantity = (productId, newQuantity) => {
    const id = String(productId);
    
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCart(prev =>
      prev.map(item =>
        String(item.id) === id
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('romshaf-cart');
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}