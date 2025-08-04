import React from "react";
import "./Homepage.css";
import Navbar from "./components/Navbar";
import EssenceBanner from "./components/EssenceBanner";
import AzhaNorthBanner from "./components/AzhaNorthBanner";
import MapComponent from "./components/MapComponent";
import Banner from "./components/Banner";
import MasterPlan from "./components/MasterPlan";
import LandBeaches from "./components/LandBeaches";
import Amenities from "./components/Amenities";
import AzhaNorth from "./components/AzhaNorth";
import Partnerlogo from "./components/Partnerlogo";
import Madhaar from "./components/Madaar";
import Footer from "./components/Footer";

export default function Homepage() {
  return (
    <div className="homepage">
      <div className="back1">
        <div className="navbarimport">
          <Navbar />
        </div>
        <EssenceBanner />
      </div>
      <div className="back2">
        <AzhaNorthBanner />
      </div>

      <MapComponent />

      <div className="back4">
        <Banner />
      </div>
      <div className="back5">
        <MasterPlan />
      </div>

      <div className="back6">
        <LandBeaches />
      </div>

      <div className="back7">
        <Amenities />
      </div>
      <div className="back8">
        <AzhaNorth />
      </div>
      <div className="back9">
        <Partnerlogo />
      </div>
      <div className="back10">
        <Madhaar />
      </div>
      <div className="back11">
        <Footer />
      </div>
    </div>
  );
}
