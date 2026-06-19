import { categories } from "../data/products";

export default function CategoryNav({ activeCategory, onSelectCategory }) {
  return (
    <nav className="secondary-nav">
      <ul>
        {categories.map((cat) => (
          <li key={cat}>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); onSelectCategory(cat); }}
              style={activeCategory === cat ? { color: "#febd69" } : undefined}
            >
              {cat === "All" ? "☰ All" : cat}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
