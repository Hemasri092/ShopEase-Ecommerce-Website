import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>ShopEase</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={20} />
          Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
