import "../styles/Hero.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const doodleUrl =
  "https://api.dicebear.com/9.x/pixel-art/png?seed=heroDoodle&size=70&flip=true";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-actions">
          <button className="icon-button">
            <img
              src="https://framerusercontent.com/images/dPPj3da3myamUCXeeKADEiJOFg.png"
              alt="Mail Icon"
              className="icon-image"
            />
          </button>
          <button className="icon-button">
            <FontAwesomeIcon
              icon={faWhatsapp}
              size="md" // You can also use "2x" if you want it slightly larger
              className="whatsapp-icon"
            />
          </button>
          <button>CV</button>
        </div>

        <div className="hero-content">
          <p className="ivy-line">
            Born in India, raised in Nairobi, Ho Chi Minh and Dhaka, I&apos;m{" "}
            <br />
            a super adaptive designer building successful products that <br />
            feel natural and just <span className="italic">right.</span>
          </p>
        </div>

        <p className="subtext">
          I have 2.5 years of full‑time and internship experience, and I&apos;ve
          delivered 40+ projects for millions.
        </p>

        <img
          src={doodleUrl}
          alt="Pixel Doodle"
          className="hero-doodle"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
    </section>
  );
}
