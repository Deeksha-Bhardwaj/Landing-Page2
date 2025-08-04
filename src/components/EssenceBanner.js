import React from "react";
import "./EssenceBanner.css";
// import { FaDownload } from 'react-icons/fa';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faInfoCircle, faPlay } from '@fortawesome/free-solid-svg-icons';

const EssenceBanner = () => {
  return (
    <div className="essence-banner">
      <div className="essence-text">
        <h1>
          <span className="north">
            <i>north's</i>
          </span>
          <br />
          <span className="true_essence">TRUE ESSENCE</span>
        </h1>
        <div className="essence-buttons">
          <button className="inquire-button"> Inquire</button>
          <button className="video-button">Play Video</button>
        </div>
      </div>
    </div>
  );
};

export default EssenceBanner;
