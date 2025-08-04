import React from "react";
import VillageCard from "./VillageCard";
import "./AzhaNorth.css";

// Import images (you will need to have these images in your project)
import diyImage from "../images/Rectangle 83.png";
import leonisImage from "../images/Rectangle 84.png";
import naviImage from "../images/Rectangle 85.png";
import velaImage from "../images/Rectangle 86 (1).png";

function AzhaNorth() {
  const villages = [
    { image: diyImage, title: "Diya", subtitle: "Life at the Lagoon" },
    {
      image: leonisImage,
      title: "Leonis",
      subtitle: "A Mediterranean Seaview Dream",
    },
    { image: naviImage, title: "Navi", subtitle: "Life on the Island" },
    {
      image: velaImage,
      title: "Vela",
      subtitle: "From One Lagoon End to Another",
    },
  ];

  return (
    <div className="azha-north">
      <h1>Azha North </h1>
      <h2>
        <i>Villages</i>
      </h2>
      <p>
        To create the north's true essence, each village has a unique character
        and story to tell. <br /> Each, a star in its own right. Explore what
        makes Azha North so bright.
      </p>
      <div className="villages-container">
        {villages.map((village, index) => (
          <VillageCard
            key={index}
            image={village.image}
            title={village.title}
            subtitle={village.subtitle}
          />
        ))}
      </div>
      <h1 id="qq">14 villages Launching soon</h1>
      <div className="azhanorth--stats">
        <div className="stat--item">
          <p>NAOS</p>
        </div>
        <div className="stat--item">
          <p>Solis</p>
        </div>
        <div className="stat--item">
          <p>Velais</p>
        </div>
        <div className="stat--item">
          <p>Velais ||</p>
        </div>
        <div className="stat--item">
          <p>Caph</p>
        </div>
        <div className="stat--item">
          <p>Lunas</p>
        </div>
        <div className="stat--item">
          <p>Alasia</p>
        </div>
        <div className="stat--item">
          <p>Norma</p>
        </div>
        <div className="stat--item">
          <p>Ogma</p>
        </div>
        <div className="stat--item">
          <p>Irena</p>
        </div>
        <div className="stat--item">
          <p>Alma</p>
        </div>
        <div className="stat--item">
          <p>Capella</p>
        </div>
        <div className="stat--item">
          <p>Canis</p>
        </div>
        <div className="stat--item">
          <p>Inquill</p>
        </div>
        <div className="stat--item">
          <p>Sirra</p>
        </div>
      </div>
    </div>
  );
}

export default AzhaNorth;
