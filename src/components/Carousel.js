import React, { useState } from 'react';
import './Carousel.css';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: 'Project 1: E-Commerce Platform',
      description: 'A full-featured online shopping platform with secure payment integration',
      image: 'https://via.placeholder.com/800x400?text=Project+1',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Project 2: AI Chatbot Application',
      description: 'Intelligent conversational AI with natural language processing',
      image: 'https://via.placeholder.com/800x400?text=Project+2',
      tags: ['Python', 'TensorFlow', 'React']
    },
    {
      title: 'Project 3: Financial Dashboard',
      description: 'Real-time data visualization and analytics dashboard',
      image: 'https://via.placeholder.com/800x400?text=Project+3',
      tags: ['Vue.js', 'D3.js', 'WebSocket']
    },
    {
      title: 'Project 4: Social Media App',
      description: 'Modern social networking platform with real-time updates',
      image: 'https://via.placeholder.com/800x400?text=Project+4',
      tags: ['React Native', 'Firebase', 'GraphQL']
    }
  ];

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="carousel-container">
      <div className="carousel">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-card ${index === currentSlide ? 'active' : ''}`}
              style={{
                transform: `perspective(1000px) rotateY(${index === currentSlide ? 0 : index < currentSlide ? -90 : 90}deg)`,
                transitionDelay: `${Math.abs(index - currentSlide) * 100}ms`
              }}
            >
              <div className="card-content">
                <img src={slide.image} alt={slide.title} />
                <div className="card-info">
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                  <div className="tags">
                    {slide.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="carousel-control prev" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="carousel-control next" onClick={nextSlide}>
          &#10095;
        </button>
        
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;