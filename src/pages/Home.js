import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to My Portfolio</h1>
          <p className="mission-statement">
            I create innovative web solutions that bridge technology and user experience, 
            delivering exceptional digital products that make a difference.
          </p>
          <Link to="/about" className="cta-button">Learn More About Me</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;