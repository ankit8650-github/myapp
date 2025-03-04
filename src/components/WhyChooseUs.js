import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./WhyChooseUs.css";

// Import Images
import BestPrice from "../assets/bestprice.jpg"; 
import SupplyChain from "../assets/supplychain.jpg"; 
import Global from "../assets/trade.jpg"; 
import Eco from "../assets/eco.jpg"; 

const WhyChooseUs = () => {
  const features = [
    { img: BestPrice, title: "Best Pricing" },
    { img: SupplyChain, title: "Reliable Supply Chain" },
    { img: Global, title: "Global Expertise" },
    { img: Eco, title: "Eco-Friendly Operation" },
  ];

  return (
    <Container id="whychooseus" className="why-choose-us text-center">
      <h2 className="fw-bold mb-5">Why Choose Us</h2>
      <Row className="justify-content-center">
        {features.map((feature, index) => (
          <Col key={index} xs={12} sm={6} lg={3} className="mb-4">
            <div className="feature-item">
              <img src={feature.img} alt={feature.title} className="feature-img" />
              <h5 className="feature-title">{feature.title}</h5>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default WhyChooseUs;


// import React from "react";
// import { Container, Row, Col ,Card} from "react-bootstrap";
// import BestPrice from "../assets/bestprice.jpg"; 
// import SupplyChain from "../assets/supplychain.jpg"; 
// import Global from "../assets/trade.jpg"; 
// import Eco from "../assets/eco.jpg"; 

// const WhyChooseUs = () => {

//   return (
//     <Container id="products" className="my-5">
//     <h1 className="text-center mb-4">Why Choose Us</h1>
//       <Row className="align-items-center text-center text-md-start mt-5">
//         {/* Best Pricing */}
//         <Col md={4} className="mb-4">
//           <h3 className="fw-bold text-primary">Best Pricing</h3>
//         </Col>

//         {/* Price Icon */}
//         <Col md={2} className="mb-4 d-flex justify-content-center">
//           <Card className="icon-card">
//             <Card.Img src={BestPrice} alt="Best Price Icon" />
//           </Card>
//         </Col>


//         {/* Vision */}
//         <Col md={4} className="mb-4">
//           <h3 className="fw-bold text-primary">Reliable Supply Chain</h3>
//         </Col>
//         {/* Supply Chain Icon */}
//         <Col md={2} className="mb-4 d-flex justify-content-center">
//           <Card className="icon-card">
//             <Card.Img src={SupplyChain} alt="Supply Chain Icon" />
//           </Card>
//         </Col>
//       </Row>


//       {/* Global Expertise & Vision in a Single Row */}
//       <Row className="align-items-center text-center text-md-start">
//         {/* Mission */}
//         <Col md={4} className="mb-4">
//           <h3 className="fw-bold text-primary">Global Expertise</h3>
//         </Col>

//         {/* High Quality Icon */}
//         <Col md={2} className="mb-4 d-flex justify-content-center">
//           <Card className="icon-card">
//             <Card.Img src={Global} alt="Global Icon" />
//           </Card>
//         </Col>


//         {/* Eco friendly */}
//         <Col md={4} className="mb-4">
//           <h3 className="fw-bold text-primary">Eco-Friendly Operation</h3>
//         </Col>

//                 {/* Eco Friendly Icon */}
//                 <Col md={2} className="mb-4 d-flex justify-content-center">
//           <Card className="icon-card">
//             <Card.Img src={Eco} alt="Eco Friendly" />
//           </Card>
//         </Col>
//       </Row>
//   </Container>
//   );
// };

// export default WhyChooseUs;
