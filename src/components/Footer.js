import React from "react";
import AzhaLogo from "./Azhalogo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";
import mdr from "../images/Madaarlogo[white] 2.png";

const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-left">
        <div>
          <AzhaLogo />
        </div>
        <div>
          <nav>
            <ol className="nn">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Amenities</a>
              </li>
              <li>
                <a href="#">Village</a>
              </li>
              <li>
                <a href="#">Get in touch</a>
              </li>
            </ol>
          </nav>
        </div>
        <div>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faFacebookF} className="iconss" />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} className="iconss" />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedinIn} className="iconss" />
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faYoutube} className="iconss" />
          </a>
        </div>
        <div className="footer-project">
          <p>
            Project by <img src={mdr} alt="Madhaar Logo" />
          </p>
        </div>
        <p className="footer-copy">&copy; 2022 AZHA - Made by W&A</p>
      </div>
      <div className="footer-right">
        <h4>Join Azha's newsletter</h4>
        <p>Enter your email address here, get our news.</p>
        <form className="footer-form">
          <input type="email" placeholder="Your email address" />
        </form>
        <button type="submit">SUBSCRIBE</button>
      </div>
    </div>
  );
};

export default Footer;
