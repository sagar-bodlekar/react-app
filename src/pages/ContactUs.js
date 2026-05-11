import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-page">
      <div className="hero-section">
        <h1>Contact Us</h1>
        <p>Feel free to reach out for collaborations or inquiries.</p>
      </div>
      <form className="contact-form" onSubmit={e => e.preventDefault()}>
        <label>Name</label>
        <input type="text" placeholder="Your Name" required />
        <label>Email</label>
        <input type="email" placeholder="you@example.com" required />
        <label>Message</label>
        <textarea placeholder="Your Message" rows="5" required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default ContactUs;