import { Link } from "react-router-dom";
import { BookOpen, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand information */}
        <div className="footer-brand">
          <div className="nav-logo">
            <BookOpen size={28} color="#3654e8" />
            <h2>Book<span>Hub</span></h2>
          </div>

          <p>Your online destination for great books.</p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/categories">Categories</Link>
        </div>

        {/* Company links */}
        <div className="footer-links">
          <h3>Company</h3>

          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <Mail size={16} />
            support@bookhub.example
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 BookHub. Made by Tanishq.
      </div>

    </footer>
  );
};

export default Footer;