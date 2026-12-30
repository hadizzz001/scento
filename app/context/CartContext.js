"use client";

import React, { createContext, startTransition, useContext, useEffect, useReducer, useState } from "react";
import { withBrand } from "../lib/brand";
import { lineTotal, roundCents, withPriceNow } from "../lib/money";

const CartContext = createContext();

// A bag filled some days ago gets today's price and full names, on the page and in the order.
const asSoldNow = (line) => withPriceNow({
  ...line,
  title: withBrand(line.title),
  ...(Array.isArray(line.perTeChoices) && { perTeChoices: line.perTeChoices.map(withBrand) }),
});

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return action.payload;
    case "UPDATE_CART":
      return action.payload;
    case "REMOVE_FROM_CART":
      return state.filter((item) => item._id !== action.payload);
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], (initial) => {
    if (typeof window !== "undefined") {
      try {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart).map(asSoldNow) : initial;
      } catch (error) {
        console.error("Error parsing cart from localStorage:", error);
        return initial;
      }
    }
  });

  const [quantities, setQuantities] = useState(() => {
    if (typeof window !== "undefined") {
      const storedQuantities = localStorage.getItem("quantities");
      return storedQuantities ? JSON.parse(storedQuantities) : {};
    }
  });

  const [selectedColors, setSelectedColors] = useState(() => {
    if (typeof window !== "undefined") {
      const storedColors = localStorage.getItem("selectedColors");
      return storedColors ? JSON.parse(storedColors) : {};
    }
  });

  const [selectedSizes, setSelectedSizes] = useState(() => {
    if (typeof window !== "undefined") {
      const storedSizes = localStorage.getItem("selectedSizes");
      return storedSizes ? JSON.parse(storedSizes) : {};
    }
  });

  // The server cannot know the bag, so the first draw in the browser must not show it
  // either: React then threw the page away and drew it again, or stopped with dead buttons.
  // Until `ready` (a moment later) `cart` is undefined: not known yet.
  const [ready, setReady] = useState(false);
  useEffect(() => startTransition(() => setReady(true)), []);

  useEffect(() => {
    if (typeof window !== "undefined")
      localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (typeof window !== "undefined")
      localStorage.setItem("quantities", JSON.stringify(quantities));
  }, [quantities]);

  useEffect(() => {
    if (typeof window !== "undefined")
      localStorage.setItem("selectedColors", JSON.stringify(selectedColors));
  }, [selectedColors]);

  useEffect(() => {
    if (typeof window !== "undefined")
      localStorage.setItem("selectedSizes", JSON.stringify(selectedSizes));
  }, [selectedSizes]);

  // Each line rounded to the cent, then the sum (6.60 × 3 = 19.80, not 19.799999999999997).
  const subtotal = roundCents(cart?.reduce((acc, item) => acc + lineTotal(item, quantities[item._id] || 1), 0));

  const addToCart = (
    item,
    quantity = 1,
    selectedColor = "",
    selectedSize = ""
  ) => {
    const existingCartItemIndex = cart.findIndex(
      (cartItem) => String(cartItem._id) === String(item._id)
    );

    if (existingCartItemIndex !== -1) {
      setQuantities((prev) => ({
        ...prev,
        [item._id]: quantity,
      }));

      setSelectedColors((prev) => ({
        ...prev,
        [item._id]: selectedColor,
      }));

      setSelectedSizes((prev) => ({
        ...prev,
        [item._id]: selectedSize,
      }));

      dispatch({
        type: "UPDATE_CART",
        payload: cart.map((cartItem) =>
          String(cartItem._id) === String(item._id)
            ? {
                ...cartItem,
                quantity,
                selectedColor,
                selectedSize,
              }
            : cartItem
        ),
      });
    } else {
      dispatch({
        type: "ADD_TO_CART",
        payload: [
          ...cart,
          {
            ...item,
            quantity,
            selectedColor,
            selectedSize,
          },
        ],
      });

      setQuantities((prev) => ({
        ...prev,
        [item._id]: quantity,
      }));

      setSelectedColors((prev) => ({
        ...prev,
        [item._id]: selectedColor,
      }));

      setSelectedSizes((prev) => ({
        ...prev,
        [item._id]: selectedSize,
      }));
    }
  };

  const removeFromCart = (itemId) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: itemId });

    setQuantities((prev) => {
      const { [itemId]: removedItem, ...newQuantities } = prev;
      return newQuantities;
    });

    setSelectedColors((prev) => {
      const { [itemId]: removedColor, ...newColors } = prev;
      return newColors;
    });

    setSelectedSizes((prev) => {
      const { [itemId]: removedSize, ...newSizes } = prev;
      return newSizes;
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
    setQuantities({});
    setSelectedColors({});
    setSelectedSizes({});
  };

  return (
    <CartContext.Provider
      value={{
        cart: ready ? cart : undefined,
        addToCart,
        removeFromCart,
        clearCart,
        quantities,
        subtotal,
        selectedColors,
        selectedSizes,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export { CartProvider, useCart };
