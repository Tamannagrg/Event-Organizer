import React from 'react';
import '../css/Services.css';

const Services = () => {
    return (
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="services-list">
          <div className="service-item">
            <img src="src/assets/wedding.jpg" alt="Wedding"/>
            <h3>Wedding Events</h3>
            <p>Full venue decoration, photography & more.</p>
          </div>
          <div className="service-item">
            <img src="src/assets/engagement.jpg" alt="Engagement"/>
            <h3>Engagement Events</h3>
            <p>Elegant setups to celebrate your next step.</p>
          </div>
          <div className="service-item">
            <img src="src/assets/birthday.jpg" alt="Birthday"/>
            <h3>Birthday Events</h3>
            <p>Fun, creative, and memorable birthday parties.</p>
          </div>
        </div>
      </section>
    );
  };

export default Services;
