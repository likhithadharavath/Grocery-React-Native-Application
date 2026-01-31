import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const clearCart = () => setCart([]);

  // Add item (ONLY USED FOR SIMPLE ADD)
  const addToCart = (item) => {
    const exists = cart.find((c) => c.id === item.id);

    if (exists) {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, quantity: item.quantity } : c
        )
      );
    } else {
      setCart([...cart, item]);
    }
  };

  // DIRECT — Single source of truth for qty
  const setQty = (id, qty, item = null) => {
    if (qty <= 0) {
      // Remove item
      setCart(cart.filter((c) => c.id !== id));
      return;
    }

    const exists = cart.find((c) => c.id === id);

    if (exists) {
      // Update existing
      setCart(cart.map((c) => (c.id === id ? { ...c, quantity: qty } : c)));
    } else if (item) {
      // Add new item
      setCart([...cart, { ...item, quantity: qty }]);
    }
  };

  const increaseQty = (id) => {
    const exists = cart.find((c) => c.id === id);
    if (exists) setQty(id, exists.quantity + 1);
  };

  const decreaseQty = (id) => {
    const exists = cart.find((c) => c.id === id);
    if (exists) setQty(id, exists.quantity - 1);
  };

  const totalAmount = cart.reduce((sum, c) => {
    const priceNum = Number(c.price.replace(/[^0-9]/g, ""));
    return sum + priceNum * c.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        setQty,
        totalAmount,
        clearCart, // <<--- ADD THIS
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
