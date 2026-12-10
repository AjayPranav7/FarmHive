import React from "react";
import "./GetStarted.css";

const GetStarted = () => {
  return (
    <div id="get-started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        <div className="flexColCenter inner-container">
          <span className="primaryText">Get started with FarmHive</span>
          <span className="secondaryText">
            Join us and discover the best land-sharing opportunities at unbeatable terms!
            <br />
            Find your sites soon and start farming.
          </span>
          
          {/* ✅ Fixed: Removed href from <button>, used <a> inside it */}
          <a href="mailto:ajaypranavcs@gmail.com" className="button">
            Get Started
          </a>

        </div>
      </div>
    </div>
  );
};

export default GetStarted;
