import React from 'react';
import "./Madaar.css";
import port from '../images/image 1.png'
import mdr from '../images/Group (3).png'

const Madaar = () => {
  return (
    <div className="madhaar-container">
      <div className="madhaar-content">
       <img className='mdr-imgage' src={mdr} alt="error" />
        <p className="madhaar-text">
          Through steady, studied growth, Madaar is able to tailor luxury real <br />
          estate solutions to different lifestyles. From Ain Sokhna to the North <br />
          Coast and beyond, Madaar has leveraged its roots in hospitality, through <br />
          Sunrise Group, to continually create the best possible version of the <br />
          human experience in Egypt.
        </p>
        <p className="madhaar-text">
          Never compromising on quality since 2015, our course axis set towards <br />
          being a leading real estate developer, integrating the best in the world <br />
          of hospitality into everyday lives across the country’s beaches and <br />
          urban centers.
        </p>
        <a href="https://madaar.com" className="madhaar-link"><button>VISIT MADAAR</button></a>
      </div>
      <div className="madhaar-image">
        <img src={port} alt="Artistic Shapes" />
      </div>
    </div>
  );
};

export default Madaar;
