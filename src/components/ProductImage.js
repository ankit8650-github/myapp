import React from "react";
import { Carousel } from "react-bootstrap";

// Import images
import Img1 from "../assets/background.jpg";
import Img2 from "../assets/productImage1.jpg";
import Img3 from "../assets/productImage2.jpg";
import Img4 from "../assets/productImage3.jpg";
import Img5 from "../assets/vendor.jpg";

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
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Img4}
            alt="Fourth slide"
            style={{ height: "50vh", objectFit: "cover" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={Img5}
            alt="Fifth slide"
            style={{ height: "50vh", objectFit: "cover" }}
          />
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default ProductImage;
