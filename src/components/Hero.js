import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Little Lemon</h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-description">
            A family owned Mediterranean restaurant, focused on traditional recipes 
            served with a modern twist.
          </p>
          <button className="hero-button">Reserve a Table</button>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
            alt="Mediterranean appetizers on a tray" 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
