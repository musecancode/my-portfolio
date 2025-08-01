import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-section">
      <div className="card-row">
        <div className="super-card">
          <h3>I don't wait for tasks.</h3>
          <p>
            I initiate.
            <br />
            Within my first days at IFANOW, I spoke to support, attended demos,
            found multiple bottlenecks, and worked to fix them.
          </p>
        </div>

        <div className="super-card">
          <h3>I add meaning to ambiguity.</h3>
          <p>
            My experience has primarily involved making sense out of complex
            systems and ambitious but ambiguous ideas, and making them real.
          </p>
        </div>
      </div>

      <div className="card-single">
        <div className="super-card">
          <h3>New challenges excite me</h3>
          <p>
            When I get something I've never tried before, I sit down and I
            figure it out until I've got it.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
