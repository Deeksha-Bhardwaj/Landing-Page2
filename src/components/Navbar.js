import React from "react";
import "./Navbar.css";
import BrochureButton from "./BrochureButton";
import AzhaLogo from "./Azhalogo";

export default function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="logo">
          <AzhaLogo />
        </div>
        <div className="navbarcontent">
          <nav>
            <ol className="nn">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Amenities</a>
              </li>
              <li>
                <a href="#">Village</a>
              </li>
              <li>
                <a href="#">Get in touch</a>
              </li>
            </ol>
          </nav>
        </div>
        <div className="broucherbuttoncontent">
          <BrochureButton />
        </div>
      </div>
    </>
  );
}
