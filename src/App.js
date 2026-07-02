import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./components/Home";

import Menu from "./components/Menu";

import Cart from "./components/Cart";

import About from "./components/About";

import Contact from "./components/Contact";

import CartProvider from "./context/CartContext";

function App() {

  return (

    <CartProvider>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/menu" element={<Menu />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </BrowserRouter>

    </CartProvider>

  );

}

export default App;