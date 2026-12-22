import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("cart", []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const cartCount = cart.length;

  const data = {
    cart,
    cartCount,
    addToCart,
  };

  return (
    <CartContext.Provider value={data}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;