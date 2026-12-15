import { createContext } from "react";
import { useState } from "react";

export const CartContext = createContext();

function CartProvider ({children}){
  const [cart,setCart]=useState([])
    const addToCart = (product) => {
      
        setCart((prev) => [...prev, product]);
    };

    const cartCount = cart.length;

    const data = {
    cart,
    cartCount,
    addToCart
  };
  return (
    <CartContext.Provider value={data}>
      {children}
    </CartContext.Provider>
  );

 }

export default CartProvider;