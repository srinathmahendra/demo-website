import React from "react";
import "./HeroSection.css";

const SecondSection = () => {
  const images = [
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1200&q=80", 
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80", 
    "https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=1200&q=80", 
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80", 
  ];

  return (
    <section className="second-section">
      {/* ---------- LEFT SIDE ---------- */}
      <div className="left-content">
        <h2>Empowering Innovation</h2>
        <p>
          We combine creativity and technology to deliver cutting-edge digital
          experiences that inspire and engage. Our goal is to transform your
          ideas into meaningful solutions with impact.
        </p>
        <button className="know-btn">Know More ▶</button>
      </div>

      {/* ---------- RIGHT SIDE ---------- */}
      <div className="right-content">
        <div className="vertical-slider">
          <div className="slide-track">
            {[...images, ...images].map((image, index) => (
              <div className="slide" key={index}>
                <img src={image} alt={`Slide ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondSection;
