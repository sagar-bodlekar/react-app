import React from 'react';
import './Home.css';
import Marquee from '../components/Marquee';
import Carousel from '../components/Carousel';

const Home = () => {
  return (
    <div className="home-page">
      <Marquee />
      <section className="welcome-section">
        <h1>Welcome to My Portfolio</h1>
        <p>Explore my services, projects, and get in touch.</p>
      </section>
      <Carousel />
    </div>
  );
};

export default Home;