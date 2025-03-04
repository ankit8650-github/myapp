import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./BrandCarousel.css";

// Import brand logos
import tvsTyres from "../assets/tvs.jpg"; 
import jkTyre from "../assets/jktyre.jpg"; 
import michelin from "../assets/michelinlogo.png";
import ceat from "../assets/ceatlogo.png";
import apollo from "../assets/apollo.jpg";

const BrandCarousel = () => {
  const settings = {
    infinite: true,
    speed: 4000, // Smooth transition speed
    slidesToShow: 5, // Default: 5 logos visible
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000, // Auto-slide every 2s
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024, // Tablets & smaller desktops
        settings: {
          slidesToShow: 5, // Keep 5 logos visible
        },
      },
      {
        breakpoint: 768, // Mobile & small tablets
        settings: {
          slidesToShow: 4, // Show only 4 logos
        },
      },
      {
        breakpoint: 480, // Extra small screens
        settings: {
          slidesToShow: 3, // Keep 3 logos on mobile too
        },
      },
    ],
  };

  return (
    <div className="brand-carousel">
      <h2 className="text-center fw-bold text-white mb-4">We Recycle All Brand Tyres</h2>
      <Slider {...settings}>
        <div className="brand-slide">
          <img src={tvsTyres} alt="TVS Tyres" />
        </div>
        <div className="brand-slide">
          <img src={jkTyre} alt="JK Tyre" />
        </div>
        <div className="brand-slide">
          <img src={michelin} alt="Michelin" />
        </div>
        <div className="brand-slide">
          <img src={ceat} alt="CEAT" />
        </div>
        <div className="brand-slide">
          <img src={apollo} alt="Apollo Tyres" />
        </div>
      </Slider>
    </div>
  );
};

export default BrandCarousel;
