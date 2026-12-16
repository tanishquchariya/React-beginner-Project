import React from "react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <h1>Virtual healthcare for you</h1>
        <p>
          doctocJI provides progressive, and affordable
          healthcare, accessible on mobile and online
          for everyone.
        </p>
        <button type="button" className="consult-btn">Consult today</button>
      </div>
      
      <div className="hero-right">
        <img src="photo1.png" alt="Virtual healthcare illustration" />
      </div>
    </section>
  );
};

export default Hero;
