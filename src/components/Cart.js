import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Cart.css";

function Cart() {

const {
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
  totalPrice,
  totalItems
} = useContext(CartContext);

  const [placed, setPlaced] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery"
  });

  const handleChange = (e) => {

    setCustomer({

      ...customer,

      [e.target.name]: e.target.value

    });

  };

  const placeOrder = () => {

    if (cartItems.length === 0) {

      alert("Your cart is empty!");

      return;

    }

    if (
      customer.name === "" ||
      customer.phone === "" ||
      customer.address === ""
    ) {

      alert("Please fill all customer details.");

      return;

    }

    clearCart();
    setPlaced(true);

  };

  if (placed) {

    return (

      <div className="success">

        <h1>🎉 Order Placed Successfully!</h1>

        <h2>Thank You for ordering from Food Fiesta.</h2>

        <p>Your delicious food is on the way 🚚</p>

      </div>

    );

  }

  return (

    <div className="cart">

      <h1>Your Cart</h1>

      {

        cartItems.length === 0 ?

        (

          <h2>No items added yet.</h2>

        )

        :

        (

          <>

            {

              cartItems.map((item)=>(

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="details">

                    <h2>{item.name}</h2>

                    <h3>₹{item.price}</h3>

                  </div>

                  <div className="quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                  <button

                    className="remove"

                    onClick={() =>
                      removeItem(item.id)
                    }

                  >

                    Remove

                  </button>

                </div>

              ))

            }

            <div className="summary">

              <h2>Total Items : {totalItems}</h2>

              <h2>Total Amount : ₹{totalPrice}</h2>

            </div>

            <div className="checkout">

              <h2>Customer Details</h2>

              <input

                type="text"

                placeholder="Customer Name"

                name="name"

                onChange={handleChange}

              />

              <input

                type="text"

                placeholder="Phone Number"

                name="phone"

                onChange={handleChange}

              />

              <textarea

                placeholder="Delivery Address"

                name="address"

                onChange={handleChange}

              />

              <select

                name="payment"

                onChange={handleChange}

              >

                <option>Cash on Delivery</option>

                <option>UPI</option>

                <option>Credit / Debit Card</option>

              </select>

              <button

                className="place"

                onClick={placeOrder}

              >

                Place Order

              </button>

            </div>

          </>

        )

      }

    </div>

  );

}

export default Cart;