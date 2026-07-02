import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (food) => {

    const itemExists = cartItems.find(
      (item) => item.id === food.id
    );

    if (itemExists) {

      setCartItems(
        cartItems.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCartItems([
        ...cartItems,
        {
          ...food,
          quantity: 1
        }
      ]);

    }

  };

  const increaseQuantity = (id) => {

    setCartItems(

      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    );

  };

  const decreaseQuantity = (id) => {

    setCartItems(

      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)

    );

  };

  const removeItem = (id) => {

    setCartItems(

      cartItems.filter((item) => item.id !== id)

    );

  };
const clearCart = () => {
  setCartItems([]);
};
  const totalPrice = cartItems.reduce(

    (total, item) =>

      total + item.price * item.quantity,

    0

  );

  const totalItems = cartItems.reduce(

    (total, item) =>

      total + item.quantity,

    0

  );

  return (

    <CartContext.Provider
  value={{
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    totalItems,
    totalPrice
  }}
>
      {children}

    </CartContext.Provider>

  );

}

export default CartProvider;