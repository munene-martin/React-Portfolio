import React from "react";
import "./Hero.css";
import quagmire from "../assets/quagmire.jpg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm <span>Martin</span></h1>
          <h2>Backend Developer</h2>
          <p>
            I craft sleek, responsive, and user-friendly web experiences using
            React, JavaScript, and modern design tools.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>

        <div className="hero-image">
          <img src={quagmire} alt="Martin" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
