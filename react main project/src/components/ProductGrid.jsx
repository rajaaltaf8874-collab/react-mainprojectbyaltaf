import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onAddToCart, onSelect, emptyMessage }) {
  if (products.length === 0) {
    return <p id="noResults">{emptyMessage || "No results found 😕"}</p>;
  }

  return (
    <section className="products">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onSelect={onSelect} />
      ))}
    </section>
  );
}
