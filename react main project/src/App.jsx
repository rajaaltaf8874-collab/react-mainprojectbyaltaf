import { useMemo, useState } from "react";
import { products } from "./data/products";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import Slideshow from "./components/Slideshow";
import ProductGrid from "./components/ProductGrid";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import "./index.css";

// Fisher-Yates, same algorithm as the original -- but this returns a NEW
// array instead of mutating the source in place. The original shuffled
// the real `products` array on every load, which meant "featured" was
// just the first 5 items of the same shuffle used for "all products."
// Cute coincidence, not a design decision.
function shuffled(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [featuredSeed, setFeaturedSeed] = useState(0);

  // useMemo so featured products only re-shuffle when explicitly asked
  // (logo click), not on every keystroke in the search box like a
  // naive re-render would otherwise cause.
  // featuredSeed is intentionally unused inside the memo body; it exists
  // only as a dependency to trigger a reshuffle on demand (logo click).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const featuredProducts = useMemo(() => shuffled(products).slice(0, 5), [featuredSeed]);

  const isSearching = searchTerm.trim() !== "";

  const visibleProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  function handleAddToCart(name) {
    setCartCount((c) => c + 1);
    alert("Added to cart: " + name);
  }

  function handleSelectCategory(cat) {
    setActiveCategory(cat);
    setSearchTerm(""); // matches original behavior: category filter resets search
  }

  const selectedProduct = products.find((p) => p.id === selectedId) || null;

  if (selectedId !== null) {
    return (
      <div className={darkMode ? "dark-mode" : ""}>
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          cartCount={cartCount}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onLogoClick={() => setSelectedId(null)}
        />
        <ProductDetail product={selectedProduct} onBack={() => setSelectedId(null)} onAddToCart={handleAddToCart} />
        <Footer />
      </div>
    );
  }

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        cartCount={cartCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onLogoClick={() => setFeaturedSeed((s) => s + 1)}
      />
      <CategoryNav activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />
      <Slideshow />

      {!isSearching && activeCategory === "All" && (
        <>
          <h2 className="featured-title">⭐ Featured Today</h2>
          <section className="featuredProducts">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="product"
                data-category={p.category}
                onClick={() => setSelectedId(p.id)}
              >
                <img src={p.image} alt={p.category} />
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
                <div className="btn-group">
                  <button className="btn-cart" onClick={(e) => { e.stopPropagation(); handleAddToCart(p.name); }}>
                    Add to Cart
                  </button>
                  <button className="btn-buy" onClick={(e) => e.stopPropagation()}>Buy Now</button>
                </div>
              </div>
            ))}
          </section>
        </>
      )}

      <h2 className="products-title">All Products on website</h2>
      <ProductGrid
        products={visibleProducts}
        onAddToCart={handleAddToCart}
        onSelect={setSelectedId}
      />

      <BackToTop />
      <Footer />
    </div>
  );
}
