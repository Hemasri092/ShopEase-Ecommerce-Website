function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        width="300"
        height="220"
      />

      <h3>{product.name}</h3>

      <p className="category">
        {product.category}
      </p>

      <p>⭐ {product.rating}</p>

      <h3>₹{product.price}</h3>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
