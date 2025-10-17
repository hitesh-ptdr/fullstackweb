import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Slider.css";

const banners = [
  "https://i.ibb.co/D9wkjXZ/fashion-sale-banner.jpg",
  "https://i.ibb.co/jJ2gJHR/electronics-sale-banner.jpg",
  "https://i.ibb.co/jWmfQkB/shoes-sale-banner.jpg",
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 700,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: true,
  pauseOnHover: true,
};

const SliderComponent = () => {
  return (
    <div className="top-slider">
      <Slider {...sliderSettings}>
        {banners.map((url, i) => (
          <div key={i} className="slide-item">
            <img src={url} alt={`banner-${i}`} className="slide-img" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Slider; 
