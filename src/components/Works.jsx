import React from 'react';
import '../css/Works.css';

const Works = () => {
    return (
      <section id="works" className="works">
        <h2>Our Works</h2>
        <div className="works-gallery">
          <img src="src/assets/event1.jpg" alt="Event 1" />
          <img src="src/assets/event2.jpg" alt="Event 2" />
          <img src="src/assets/event3.jpg" alt="Event 3" />
          <img src="src/assets/event4.jpg" alt="Event 4" />
        </div>
      </section>
    );
  };

export default Works;
