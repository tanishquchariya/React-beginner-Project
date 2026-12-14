import React from 'react'

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="social-links">
        <a href="#works">Projects</a>
        <a href="#blog">Blog</a>
        <a href="#">Back to top</a>
      </div>

      <p>
        Copyright © {new Date().getFullYear()}
        {" "}Tanishq Uchariya. All rights reserved.
      </p>

      <p>Designed and Developed by Tanishq Uchariya</p>

    </footer>
  );
}

export default Footer;