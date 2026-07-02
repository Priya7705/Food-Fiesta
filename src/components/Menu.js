import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Menu.css";

import burger from "../images/burger.jpg";
import pizza from "../images/pizza.jpg";
import fries from "../images/fries.jpg";
import drink from "../images/drink.jpg";
import sandwich from "../images/sandwich.jpg";
import icecream from "../images/icecream.jpg";

function Menu() {

  const { addToCart } = useContext(CartContext);

  const foods = [

    {
      id:1,
      name:"Veg Burger",
      price:149,
      image:burger
    },

    {
      id:2,
      name:"Margherita Pizza",
      price:299,
      image:pizza
    },

    {
      id:3,
      name:"French Fries",
      price:99,
      image:fries
    },

    {
      id:4,
      name:"Cold Drink",
      price:59,
      image:drink
    },

    {
      id:5,
      name:"Veg Sandwich",
      price:129,
      image:sandwich
    },

    {
      id:6,
      name:"Ice Cream",
      price:89,
      image:icecream
    }

  ];

  return (

    <div className="menu">

      <h1>Our Delicious Menu</h1>

      <div className="menu-container">

        {

          foods.map((food)=>(

            <div className="card" key={food.id}>

              <img
                src={food.image}
                alt={food.name}
                className="food-image"
              />

              <h2>{food.name}</h2>

              <h3>₹{food.price}</h3>

              <button
                onClick={()=>addToCart(food)}
              >
                Add to Cart
              </button>

            </div>

          ))

        }

      </div>

    </div>

  );

}

export default Menu;