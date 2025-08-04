
import React from 'react';
import "./VillageCard.css";

function VillageCard({ image, title, subtitle }) {
    return (
        <div className="village-card">
            <img src={image} alt={title} className="village-image" />
            <div className="village-text">
                <h3>{title}</h3>
                <p id='t'>{subtitle}</p>
                
            </div>
            <button id='y'>Explore {title.toUpperCase()}</button>
        </div>
    );
}

export default VillageCard;
