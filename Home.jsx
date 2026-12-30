import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>Welcome to ShopEase</h1>

        <h2>Discover Products You'll Love</h2>

        <p>
          Shop the latest electronics, fashion
          and accessories at amazing prices.
        </p>

        <Link to="/products">
          <button>Explore Products</button>
        </Link>
      </div>

    </section>
  );
}

export default Home;
