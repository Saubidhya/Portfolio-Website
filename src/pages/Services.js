import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies like React, Angular, and Vue.js.',
      icon: '💻'
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications using React Native and Flutter.',
      icon: '📱'
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that enhance usability and engagement.',
      icon: '🎨'
    },
    {
      id: 4,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs built with Node.js, Express, and MongoDB.',
      icon: '🔌'
    }
  ];

  return (
    <div className="services-container">
      <h1>My Services</h1>
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;