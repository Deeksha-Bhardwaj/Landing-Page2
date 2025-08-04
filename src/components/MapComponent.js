import React from 'react'
import redline from '../images/Frame 147 (1).png'
import mountain from '../images/Vector (3).png'
// import recmark from '../images/Rectangle 52.png'
import "./MapComponent.css"

export default function MapComponent() {
  return (
    <div className='mapbanner'>
    <h1>AZHA NORTH</h1>
      
    <h2><i>location</i></h2>
    
    <div className='container'>
     <div className='mountain-image'>
        <img src={mountain} alt="error" />
     </div>
     <div className='red-line'>
        <img src={redline} alt="error" />
     </div>
    
     
    </div>
    </div>
  );
}
