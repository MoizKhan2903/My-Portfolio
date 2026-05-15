import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="hero-subtitle">Hi, my name is</p>
        <h1 className="hero-title">Moiz Khan</h1>
        <h2 className="hero-tagline">Full Stack Developer</h2>
        <p className="hero-desc">
          I build scalable and clean web applications. Specialize in crafting robust backends and sleek, modern interfaces.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
          {/* Placeholder Link for CV download */}
          <a href="/resume.pdf" download className="btn btn-secondary" style={{borderColor: 'var(--accent-color)'}}>Download Resume</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;