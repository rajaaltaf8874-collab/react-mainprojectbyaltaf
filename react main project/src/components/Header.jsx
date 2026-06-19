export default function Header({ searchTerm, onSearchChange, cartCount, darkMode, onToggleDarkMode, onLogoClick }) {
  return (
    <header>
      <div className="logo">
        {/* Original used onclick="location.reload()" to "refresh" featured products.
            That's not a feature, that's a full page reload disguised as one.
            onLogoClick instead just re-rolls the featured shuffle in state. */}
        <a href="#" onClick={(e) => { e.preventDefault(); onLogoClick(); }}>
          <img src="https://www.pngall.com/wp-content/uploads/15/Amazon-Logo-White-Transparent.png" alt="Amazon Logo" />
        </a>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Amazon..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button>🔍</button>
      </div>

      <nav className="top-nav">
        <ul>
          <li><a href="#">Return &amp; <b>Order</b></a></li>
          <li><a href="#">Hello, Sign In<br /><b>Account &amp; Lists</b></a></li>
          <li><a href="#">Contact</a></li>
          <li><a href="#">🛒 Cart ({cartCount})</a></li>
          <li>
            <button id="darkModeBtn" onClick={onToggleDarkMode}>
              {darkMode ? "☀️" : "🌙"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
