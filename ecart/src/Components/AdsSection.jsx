import React from "react";
import ad1 from "../assets/ad1.jpg";
import ad2 from "../assets/ad2.jpg";
import ad3 from "../assets/ad3.jpg";
import "./AdsSection.css";   

const ads = [ad1, ad2, ad3];

const AdsSection = () => {
  return (   
    <section className="ads-section">     
      <h2>Exclusive Offers</h2>  
      <div className="ads-container">
        {ads.map((ad, i) => (
          <div key={i} className="ad-card">
            <img src={ad} alt={`Ad ${i}`} /> 
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdsSection;
