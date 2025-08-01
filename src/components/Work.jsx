import React from "react";
import "../styles/Work.css";

const Work = () => {
  return (
    <section className="work-section">
      <div className="work-box">
        <span className="work-symbol">+</span>
        <h2 className="work-title pixel-font">Help me fill up this space.</h2>
        <p className="work-subtitle">Let's work together.</p>
        <div className="email-button pixel-font">
          <img
            src="https://framerusercontent.com/images/dPPj3da3myamUCXeeKADEiJOFg.png"
            alt="mail"
          />
          <span>NANDINIVYAS210@GMAIL.COM</span>
        </div>
      </div>

      <div className="hero-action">
        <button className="project-button">
          View (nearly) all projects <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
};

export default Work;
