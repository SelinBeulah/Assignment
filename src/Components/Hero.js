import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <div className="badge-item">
              <div className="badge-icon">🏆</div>
              <div>
                <div className="badge-text">Leader in Medical Practice</div>
                <div className="badge-text">Management and Billing</div>
              </div>
            </div>
            <div className="providers-badge">
              <div className="provider-avatars">
                <div className="avatar avatar-1"><img src={require("../Img/D1.jpeg")} alt="" /></div>
                <div className="avatar avatar-2"><img src={require("../Img/D2.jpeg")} alt="" /></div>
                <div className="avatar avatar-3"><img src={require("../Img/D3.jpeg")} alt="" /></div>
                <div className="avatar avatar-4"><img src={require("../Img/D4.jpeg")} alt="" /></div>
              </div>
              <div>
                <div className="badge-text">Trusted by</div>
                <div className="badge-text">150,000 providers</div>
              </div>
            </div>
          </div>

          <h1 className="hero-title">
            Run your entire practice with one EHR+ platform
          </h1>

          <p className="hero-description">
            Tebra's EHR+ platform connects care, billing, scheduling, and more. Built-in AI speeds up notes, handles reviews, and automates repetitive admin work.
          </p>

          <div className="hero-buttons">
            <a href="#demo" className="btn-hero-demo">Get a demo</a>
            <a href="#explore" className="btn-hero-explore">
              Explore for free →
            </a>
          </div>
        </div>

        <div className="hero-image-section">
          <div className="platform-preview">
            
            <div className="images-wrapper">
              <div className="phone-container">
                <img 
                  src="https://www.tebra.com/_next/image?url=%2Ftebranew%2F_next%2Fstatic%2Fmedia%2Fphone%403x.deeffff4.png&w=1920&q=75" 
                  alt="Mobile App"
                  className="phone-image"
                />
              </div>

              <div className="desktop-container">
                <img 
                  src="https://www.tebra.com/_next/image?url=%2Ftebranew%2F_next%2Fstatic%2Fmedia%2Fscreen-medium.a18e4972.png&w=3840&q=75" 
                  alt="Desktop Dashboard"
                  className="desktop-image"
                />
              </div>
            </div>

          
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;