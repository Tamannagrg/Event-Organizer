import React, {useState}from "react";
import "../css/Connect.css";

const images = [
    "src/assets/slide1.jpg",
    "src/assets/slide2.jpg",
    "src/assets/slide3.jpg",
    "src/assets/slide4.jpg",
    "src/assets/slide5.jpg",
  ];

  const Connect = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

  // Next button
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Previous button
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <section className="connect">
      <div className="connect-container">
        <div className="connect-text">
          <h4>CONNECT</h4>
          <h2>Let us help you plan your perfect event!</h2>
          <button className="connect-btn">GET IN TOUCH</button>
        </div>
        <div className="connect-image">
            <img src={images[currentIndex]} alt="Decorated Event" />
            <button className="slide-btn prev" onClick={handlePrev}>❮</button>
            <button className="slide-btn next" onClick={handleNext}>❯</button>
        </div>

      </div>
    </section>
  );
};

export default Connect;
