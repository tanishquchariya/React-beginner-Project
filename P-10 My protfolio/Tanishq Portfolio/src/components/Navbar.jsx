function Navbar() {
  return (
    // Semantic navigation element
    <nav className="navbar">

      {/* Unordered list of navigation links */}
      <ul className="nav-links">

        {/* Individual navigation items */}
        <li>
          <a href="#works">Works</a>
        </li>

        <li>
          <a href="#blog">Blog</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;