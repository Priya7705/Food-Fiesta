import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {

  const { totalItems } = useContext(CartContext);

  return (

    <nav className="navbar">

      <div className="logo">
        🍽️ Food Fiesta
      </div>

      <ul className="nav-links">

        <li><Link to="/">Home</Link></li>

        <li><Link to="/menu">Menu</Link></li>

        <li><Link to="/about">About</Link></li>

        <li><Link to="/contact">Contact</Link></li>

        <li>
          <Link to="/cart">
            Cart 🛒 ({totalItems})
          </Link>
        </li>

      </ul>

    </nav>

  );

}

export default Navbar;