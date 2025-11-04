"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  console.log("new cart functionlity", cart);
  
  useEffect(() => {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart]);

  // const addToCart = (item) => setCart((prev) => [...prev, item]);
  const addToCart = (item) => {
      setCart((prev) => {
        const existingItem = prev.find((i) => i._id === item._id);
        if (existingItem) {
          return prev.map((i) => i._id === item._id ? {...i, quantity: i.quantity + 1}: i);
        }else{
          return [...prev, {...item, quantity: 1}];
        }
      })
  };


  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item._id !== id));

   // ➖ Decrease quantity (remove if 0)
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, decreaseQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export { CartProvider };
