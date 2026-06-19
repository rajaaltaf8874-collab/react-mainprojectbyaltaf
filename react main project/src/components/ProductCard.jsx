export default function ProductCard({ product, onAddToCart, onSelect }) {
  return (
    <div
      className="product"
      data-category={product.category}
      onClick={() => onSelect(product.id)}
    >
      <img src={product.image} alt={product.category} />
      <h3>{product.name}</h3>
      <p className="price">{product.price}</p>
      <div className="btn-group">
        <button
          className="btn-cart"
          onClick={(e) => {
            // stopPropagation replaces the original e.stopPropagation() —
            // same reason: don't let "add to cart" also trigger navigation
            // to the product page.
            e.stopPropagation();
            onAddToCart(product.name);
          }}
        >
          Add to Cart
        </button>
        <button className="btn-buy" onClick={(e) => e.stopPropagation()}>
          Buy Now
        </button>
      </div>
    </div>
  );
}
