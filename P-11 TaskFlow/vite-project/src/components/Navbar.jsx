import { Link } from "react-router-dom";
import { BookOpen, ShoppingCart, Search } from "lucide-react";

const Navbar = ({ searchValue, onSearchChange, cartCount }) => {
  return (
    <nav>
      <div className="nav">
        {/* Website logo */}
        <div className="nav-logo">
          <BookOpen size={32} color="#3654E8" strokeWidth={2.5} />

          <h2>
            Book<span>Hub</span>
          </h2>
        </div>

        {/* Navigation links */}
        <div className="nav-link">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/books">Books</Link>
            </li>

            <li>
              <Link to="/categories">Categories</Link>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Controlled search input */}
        <div className="nav-search">
          <Search size={20} />

          <input
            type="search"
            placeholder="Search Books..."
            aria-label="Search books"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
          />

          {searchValue.length > 0 && (
            <button type="button" onClick={() => onSearchChange("")}>
              Clear
            </button>
          )}
        </div>

        {/* Display cart count received from App */}
        <Link to="/cart">
          <div className="nav-cart">
            <ShoppingCart size={24} />
            <span>{cartCount}</span>
          </div>
        </Link>

        {/* Authentication buttons */}
        <div className="nav-auth">
          <button type="button">Login</button>
          <button type="button">Sign Up</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
