import { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const Cart = lazy(() => import("./pages/Cart"));
const About = lazy(() => import("./pages/About"));

function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    alert("Product added to cart!");
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>

      <Navbar cartCount={cart.length} />

      <Suspense fallback={<p>Loading page...</p>}>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
              />
            }
          />

          <Route path="/about" element={<About />} />

        </Routes>

      </Suspense>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
