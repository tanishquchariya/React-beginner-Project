const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/Tanishq.png" alt="doctocJI logo" />
            <h2>doctocJI</h2>
          </div>

          <p>
            doctocJI provides progressive, and affordable
            healthcare, accessible on mobile and online
            for everyone.
          </p>

          <p className="copyright">
            © doctocJI {new Date().getFullYear()}.
            All rights reserved.
          </p>
        </div>

        <div className="footer-company">
          <h2>Company</h2>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#services">Find a doctor</a></li>
            <li><a href="#apps">Apps</a></li>
          </ul>
        </div>

        <div className="footer-region">
          <h2>Region</h2>
          <ul>
            <li>Indonesia</li>
            <li>Singapore</li>
            <li>Hongkong</li>
            <li>Canada</li>
          </ul>
        </div>

        <div className="footer-help">
          <h2>Help</h2>
          <ul>
            <li>Help center</li>
            <li>Contact support</li>
            <li>Instructions</li>
            <li>How it works</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;