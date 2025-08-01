import React from "react";
import "../styles/Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <p className="pixel-text">
            © 2025 Nandini Vyas. All rights reserved.
          </p>
          <p className="footer-note">
            Made with love, endless iterations, and water, I don't drink coffee.
            Thanks.
          </p>
        </div>

        <div className="footer-right">
          <a href="#" className="icon-btn">
            in
          </a>
          <a href="#" className="icon-btn">
            <img
              src="https://framerusercontent.com/images/dPPj3da3myamUCXeeKADEiJOFg.png"
              alt="Email"
            />
          </a>
          <a href="#" className="icon-btn">
            <FontAwesomeIcon
              icon={faWhatsapp}
              size="md" // You can also use "2x" if you want it slightly larger
              className="whatsapp-icon"
            />
          </a>
          <a href="#" className="icon-btn">
            CV
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
