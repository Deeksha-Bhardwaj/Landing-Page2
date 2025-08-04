import React from 'react';
import "./MasterPlan.css";
import masterplan from '../images/Azha Final Colored Masterplan 2.png'

const MasterPlan = () => {
  return (
    <div className="masterplan-container">
      <div className="masterplan-header">
        <h1>AZHA NORTH</h1>
        <h2><i>masterplan</i></h2>

        <div className="masterplan-info">
          <h3>WORLD-CLASS MASTERPLANNER</h3>
          <h1>WATG</h1>
          <p>
            Designed for the best version of life to thrive between seaview and valley, world-renowned firm WATG took on the task of creating a masterplan for Azha North that’s unlike any other. While the scale and magnitude are an architectural feat, privacy and intimacy are tangibly felt throughout. This is in large part thanks to the sweeping lagoons and outdoor spaces that make up 88% of the real estate development.
          </p>
          <button>ENLARGE MASTER PLAN</button>
        </div>
      </div>
      
        
        <div className="masterplan-image">
          <img src={masterplan} alt="Master Plan" />
        </div>
      
    </div>
  );
};

export default MasterPlan;
