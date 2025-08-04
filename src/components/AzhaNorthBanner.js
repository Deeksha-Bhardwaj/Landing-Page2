import React from "react";
import "./AzhaNorthBanner.css";
import backgroundImage from "../images/Image 46 1.png";

const AzhaNorthBanner = () => {
  return (
    <div className="azha-north-banner">
      <h1>AZHA NORTH</h1>

      <h2>
        <i>spellbinding brightness</i>
      </h2>
      <div className="content">
        <div className="main-image">
          <img src={backgroundImage} alt="Azha North" />
        </div>
        <div className="description">
          <div className="azhanorthcontent">
            <p>
              Capturing the north's true essence was our launching point. At
              Azha North, design serves nature, technology cultivates life, and
              hospitality nourishes the soul. All surrounded by crystal lagoon
              waters. This is how the North Coast’s brightest star is born,
              spellbinding all who encounter it.
            </p>
          </div>
          <div className="location-details ">
            <h3>LOCATION</h3>
            <ul>
              <li>
                <span>Ras El Hekma Bay</span> spectacular beaches
              </li>
              <li>
                <span>212 km</span> west of Alexandria
              </li>
              <li>
                <span>Seamless access</span> direct entry from the highway
              </li>
              <li>
                <span>Breathtaking views</span> valley elevation reaches 35m
                above sea
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AzhaNorthBanner;
