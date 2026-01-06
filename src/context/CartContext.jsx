import { createContext, useContext, useState, useEffect } from "react";

// Create a context for cart
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load cart from localStorage if exists, else empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Store current order after checkout
  const [order, setOrder] = useState(null);

  // Whenever cart changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add a new product to cart
  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (!exists) {
      // Only add if not already in cart
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increase quantity of a product in cart
  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity of a product in cart (minimum 1)
  const decreaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove a product completely from cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Clear the entire cart (after checkout)
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        order,
        setOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook for using cart context
export const useCart = () => useContext(CartContext);
