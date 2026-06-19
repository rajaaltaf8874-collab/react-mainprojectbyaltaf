export default function ProductDetail({ product, onBack, onAddToCart }) {
  // In the original, a bad/missing ?id= just crashed silently on
  // `product.name` of undefined. Here we at least tell the user
  // something went wrong instead of giving them a blank white page.
  if (!product) {
    return (
      <div className="product-detail">
        <p>Product not found. <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>Go back</a></p>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-image">
        <img id="prodImage" src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h1 id="prodName">{product.name}</h1>
        <div className="rating">⭐⭐⭐⭐☆ <span>2,453 ratings</span></div>
        <hr />
        <h2 id="prodPrice" className="prod-price">{product.price}</h2>
        <p className="in-stock">✅ In Stock. FREE delivery <b>Tomorrow</b></p>
        <p id="prodDescription" className="prod-desc">{product.description}</p>
        <hr />
        <div className="prod-badges">
          <span>🚚 Free Delivery</span>
          <span>🔄 30 Day Returns</span>
          <span>🛡️ 1 Year Warranty</span>
        </div>
        <div className="prod-buttons">
          <button className="btn-cart-large" onClick={() => onAddToCart(product.name)}>
            Add to Cart
          </button>
          <button className="btn-buy-large">Buy Now</button>
        </div>
        <p className="sold-by">Ships from <b>MyMart</b> | Sold by <b>MyMart</b></p>
      </div>
    </div>
  );
}
