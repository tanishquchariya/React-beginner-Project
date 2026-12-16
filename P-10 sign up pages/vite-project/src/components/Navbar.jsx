import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <img src="Tanishq.png" alt="doctocJI logo" />
          <h2>doctocJI</h2>
        </div>

        <div className="nav-menu">
            <ul className="nav-links">
          <li>
            <a href="#services">Find a doctor</a>
          </li>

          <li>
            <a href="#apps">Apps</a>
          </li>

          <li>
            <a href="#testimonials">Testimonials</a>
          </li>

          <li>
            <a href="#about">About us</a>
          </li>
            </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
