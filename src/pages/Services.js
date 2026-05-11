import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { title: 'Web Development', description: 'Custom website development with modern technologies and responsive design.', icon: '🌐', details: 'I build beautiful, functional, and user-friendly websites using React, Node.js, and other modern frameworks.' },
    { title: 'UI/UX Design', description: 'Intuitive and engaging user interfaces with focus on user experience.', icon: '🎨', details: 'I create visually appealing designs that provide seamless user experiences across all devices.' },
    { title: 'Mobile App Development', description: 'Native and cross-platform mobile applications for iOS and Android.', icon: '📱', details: 'I develop high-performance mobile apps with clean code and smooth user interactions.' },
    { title: 'Full-Stack Solutions', description: 'End-to-end development from front-end to back-end systems.', icon: '⚡', details: 'I provide complete web solutions including database design, API development, and deployment.' },
    { title: 'E-Commerce Development', description: 'Online stores with secure payment gateways and inventory management.', icon: '🛒', details: 'I build scalable e-commerce platforms that drive sales and enhance customer experience.' },
    { title: 'SEO Optimization', description: 'Search engine optimization to improve visibility and rankings.', icon: '🔍', details: 'I implement best practices to help your website rank higher in search engine results.' }
  ];
  return (
    <div className="services-page">
      <div className="hero-section">
        <h1>Our Services</h1>
        <p>Professional web solutions tailored to your business needs</p>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <div key={i} className="service-card">
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <div className="service-details">{s.details}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;