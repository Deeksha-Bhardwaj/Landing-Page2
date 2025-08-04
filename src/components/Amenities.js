import React from "react";
import "./Amenities.css";

const Amenities = () => {
  return (
    <div className="amenities-container">
      <div className="amenities-header">
        <h1>WORLD CLASS</h1>
        <h2>
          <i>amenities</i>
        </h2>
        <p>
          We’ve poured decades of hospitality expertise <br />
          into further elevating the quality of life of Azha <br /> North
          residents.
        </p>
        <button>EXPLORE AMENITIES</button>
      </div>
      <div className="amenities-grid">
        <div className="amenity-item">Beach</div>
        <div className="amenity-item">Beach bar</div>
        <div className="amenity-item">Kids Area</div>
        <div className="amenity-item">Clubhouse</div>
        <div className="amenity-item"> Hotel</div>
        <div className="amenity-item">Lagoon</div>
        <div className="amenity-item">Commercial Area</div>
        <div className="amenity-item">Courts</div>
        <div className="amenity-item">Valley</div>
        <div className="amenity-item">Lagoon Restaurant</div>
        <div className="amenity-item">Park</div>
        <div className="amenity-item">Lifestyle</div>
        <div className="amenity-item">Serviced Apts.</div>
      </div>
    </div>
  );
};

export default Amenities;
