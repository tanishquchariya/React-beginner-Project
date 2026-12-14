import React from "react";

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1>
          Hi, I am Tanishq,
          <br />
          Full stack Developer
        </h1>
        <p>
          I am passionate about building responsive web applications using
          modern technologies and solving real-world problems through code.
        </p>
        <a href="/resume.pdf" download className="resume-btn">
          Download Resume
        </a>
      </div>
      <div className="hero-image">
        <img src="/images/profile.png" alt="Tanishq" />
      </div>
    </section>
  );
};

export default Hero;
