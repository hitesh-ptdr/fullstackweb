import React, { useRef } from "react";
import "./CategoryShowcase.css";
import Men from "../assets/men.jpg";
import Women from "../assets/women.jpg";
import Electronics from "../assets/electronics.jpg";
import Home from "../assets/home.jpg";
import Jewellery from "../assets/jewellery.jpg";   
import Groceries from "../assets/groceries.jpg";  
import Shopping from "../assets/shopping.jpg";
import Decor from "../assets/decor.jpg";
import More from "../assets/more.jpg"; 
import Clothes from "../assets/clothes.jpg";

const categories = [
  { name: "Men", img: Men },
  { name: "Women", img: Women },
  { name: "Electronics", img: Electronics },
  { name: "Home Decor", img: Home },
  { name: "Jewellery", img: Jewellery },
  { name: "Groceries", img: Groceries } ,
  {name: "Shopping", img : Shopping } ,
  {name: "Decor", img: Decor },
  {name: "More", img: More }  ,
  {name: "Cloths", img: Clothes}    

];

const CategoryShowcase = () => {
  const cardRefs = useRef([]);

  const handleMove = (e, index) => {  
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const rotateX = ((y - cy) / cy) * -10;
    const rotateY = ((x - cx) / cx) * 10;

    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    const shine = card.querySelector(".card-shine");
    if (shine) {
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      shine.style.background = `radial-gradient(600px 200px at ${px}% ${py}%, rgba(255,255,255,0.35), rgba(255,255,255,0.05), transparent 40%)`;
    }
  };

  const handleLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)`;
    const shine = card.querySelector(".card-shine");
    if (shine) shine.style.background = `none`;
  };

  return (
    <section className="category-showcase-3d">
      <h2 className="section-title">Shop by Category</h2>
      <div className="grid-3d">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="card-3d"
            ref={(el) => (cardRefs.current[i] = el)}
            onMouseMove={(e) => handleMove(e, i)}
            onMouseLeave={() => handleLeave(i)}
            role="button"
            tabIndex={0}
          >
            <div className="card-inner">
              <img
                src={cat.img}
                alt={cat.name}
                className="card-image"
                onError={(e) => (e.target.src = "/assets/fallback.jpg")}
              />
              <div className="card-overlay">
                <h3>{cat.name}</h3>
                <button className="explore-btn">Explore</button>
              </div>
              <div className="card-shine" aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryShowcase;
