import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-image">
        <img src="/images/IMG_6346.jpg" alt="Saubidhya Pandit" />
        </div>
        <div className="about-text">
          <h1>About Me</h1>
          <h2>Saubidhya Pandit</h2>
          <p>
            I am a passionate web developer with expertise in creating dynamic and responsive 
            web applications. With a background in computer science and several years of 
            experience in the industry, I specialize in JavaScript, React, Node.js, and modern 
            web technologies.
          </p>
          <p>
            My approach to development focuses on clean code, user experience, and efficient 
            solutions to complex problems. I enjoy collaborating with teams to bring innovative 
            ideas to life and continuously learning new technologies to stay at the forefront 
            of web development.
          </p>
          <a href="/Saubidhya_Pandit_Resume.pdf" className="resume-link" target="_blank" rel="noopener noreferrer">
            View My Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;