import React from 'react'
import "./Partnerlogo.css"
import watg from '../images/Frame (3).png'
import crystal from '../images/Crystal_Lagoons_logo-simple (1) 1.png'
import mimar from '../images/mimar-architecture-logo-white-official-h120.png'
import omniview from '../images/OmniView logo.png'
import designavenue from '../images/The-Design-Avenue-Logo-White.png'
import eklego from '../images/eklego logo.png'
import dci from '../images/DCI plus logo.png'


export default function Partnerlogo() {
  return (
    <div className='partner-logo-heading'>
        <h1>Azha North </h1>
        <h2><i>Partners</i></h2>
        <div className='partner-logo-image'>
        <img src={watg} alt="error" />
        <img src={crystal} alt="error" />
        <img src={mimar} alt="error" />
        <img src={omniview} alt="error" />
        <img src={designavenue} alt="error" />
        <img src={eklego} alt="error" />
        <img src={dci} alt="error" />
        
        </div>
      
    </div>
  )
}
