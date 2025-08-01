import React from "react";
import "../styles/Contact.css";
import botIcon from "./bot-icon.png"; // Replace with actual pixel image of the bot

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="breadcrumbs">
        <span>&gt;</span> Home <span>/</span> Contact me
      </div>

      <div className="email-box">
        <span className="email-icon">
          <img
            src="https://framerusercontent.com/images/dPPj3da3myamUCXeeKADEiJOFg.png"
            alt="Mail Icon"
            className="icon-image"
          />
        </span>
        <span className="email-text">NANDINIVYAS210@GMAIL.COM</span>
      </div>

      <div className="chat-section">
        <img src={botIcon} alt="Bot" className="bot-image" />
        <div className="chat-content">
          <div className="chat-bubble">
            <p className="bot-label">NANDINI BOT</p>
            <p className="chat-text">Let's build cool stuff together ↓</p>
          </div>
          <div className="email-form">
            <input type="email" placeholder="Give me your email" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
