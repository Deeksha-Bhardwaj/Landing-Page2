import React from "react";
import "./LandBeaches.css";

const LandBeaches = () => {
  return (
    <div className="landbeaches-container">
      <div className="landbeaches-header">
        <h1>AZHA NORTH</h1>
        <h2>
          <i>land & beaches</i>
        </h2>
        <p>
          Decades in the making, Azha North is founded at the brightest spot in
          the <br /> up-and-coming Ras El Hekma area, known for pristine, sandy{" "}
          <br /> beaches.
          <br />
          <br />
          Azha North is designed with land and water features that complement{" "}
          <br /> and elevate beach living.
        </p>
        <button>INQUIRE</button>
      </div>
      <div className="landbeaches-stats">
        <div className="stat-item">
          <h3>Total Area</h3>
          <h2>1.1 Million m²</h2>
          <p>250 Feddan</p>
        </div>
        <div className="stat-item">
          <h3>Water & Green Spaces</h3>
          <h2>88%</h2>
        </div>
        <div className="stat-item">
          <h3>Building Footprint</h3>
          <h2>12%</h2>
        </div>
        <div className="stat-item">
          <h3>Panoramic Views</h3>
          <h2>Up to 35m</h2>
          <p>Above sea level</p>
        </div>
        <div className="stat-item">
          <h3>Water Front Beaches</h3>
          <h2>12 km</h2>
          <p>All units are either Sea View or Lagoon View or both</p>
        </div>
      </div>
    </div>
  );
};

export default LandBeaches;
