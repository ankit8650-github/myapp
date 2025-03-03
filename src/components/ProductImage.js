import React from "react";
import { Carousel } from "react-bootstrap";

// Import images
import Img1 from "../assets/used-tyres-image.webp";
import Img2 from "../assets/usedtyres.jpg";
import Img3 from "../assets/used-tyres-image.webp";

const ProductImage = () => {
  return (
    <div className="my-3 mx-auto" style={{ width: "90%" }}> 
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Img1}
            alt="First slide"
            style={{ height: "50vh", objectFit: "cover" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Img2}
            alt="Second slide"
            style={{ height: "50vh", objectFit: "cover" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Img3}
            alt="Third slide"
            style={{ height: "50vh", objectFit: "cover" }}
          />
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default ProductImage;
