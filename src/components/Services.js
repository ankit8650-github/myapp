import React from "react";
import { Container, Row, Col ,Card} from "react-bootstrap";
import missionIcon from "../assets/mission.png"; 
import TradeIcon from "../assets/trade.jpg"; 
import Quality from "../assets/quality.jpg"; 
import Eco from "../assets/eco.jpg"; 

import UsedTyreImage from "../assets/used-tyres-image.webp";

const Services = () => {

  return (

    <Container id="products" className="my-5">
    {/* Section Heading */}
    <h1 className="text-center mb-4">Our Services</h1>
    <p className="text-center">
      We specialize in the export of high-quality shredded tires, ensuring sustainable waste management solutions with flexible trade terms.
    </p>

    <Row className="align-items-center mt-4">
      {/* Image Column */}
      <Col md={6} className="text-center">
        <img
          src={UsedTyreImage}
          alt="Used Tyres"
          className="img-fluid rounded"
          style={{ maxWidth: "100%", height: "auto" }} // Ensures responsiveness
        />
      </Col>

      {/* Product Details Column */}
      <Col md={6}>
        <Card className="shadow-lg border-0 rounded">
          <Card.Body>
            <h2 className="mb-3 text-center">Shredded Tire Exports</h2>
            <hr />
            <p><strong>High-quality shredded tires</strong> for industrial applications.</p>
            <hr />
            <p><strong>Flexible Trade Terms:</strong> Operating on FAS, FOB, and CIF terms to ensure smooth international shipments.</p>
            <hr />
            <p><strong>Sustainable Waste Solutions:</strong> Supporting eco-friendly recycling initiatives.</p>
          </Card.Body>
        </Card>
      </Col>
    </Row>

      {/* Mission & Vision in a Single Row */}
      <Row className="align-items-center text-center text-md-start mt-5">
        {/* Mission */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Shredded Tire Export</h3>
          <p>
          High-quality shredded tires for industrial applications.
          </p>
        </Col>

        {/* Mission Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={missionIcon} alt="Mission Icon" />
          </Card>
        </Col>


        {/* Vision */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Vision</h3>
          <p>
          Operating on FAS, FOB, and CIF terms to ensure smooth international shipments
          </p>
        </Col>

                {/* Vision Icon */}
                <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={TradeIcon} alt="Vision Icon" />
          </Card>
        </Col>
      </Row>


      {/* Mission & Vision in a Single Row */}
      <Row className="align-items-center text-center text-md-start">
        {/* Mission */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">High-quality shredded tires</h3>
          <p> High-quality shredded tires for industrial applications. </p>
        </Col>

        {/* High Quality Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={Quality} alt="Quality Icon" />
          </Card>
        </Col>


        {/* Eco friendly */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Sustainable Waste Solutions</h3>
          <p>To be global in the recycling chain, uniting industrial and consumer sectors. </p>
        </Col>

                {/* Eco Friendly Icon */}
                <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={Eco} alt="Eco Friendly" />
          </Card>
        </Col>
      </Row>
  </Container>

  );
};

export default Services;




// import React from 'react';
// import { Container, Row, Col, Card } from 'react-bootstrap';

// const Services = () => {
//   return (
//     <Container id="services" className="py-5">
//       <h2 className="text-center">Our Services</h2>
//       <Row>
//         <Col md={4}>
//           <Card className="p-3">
//             <Card.Body>
//               <Card.Title>Shredded Tire Exports</Card.Title>
//               <Card.Text>High-quality shredded tires for industrial applications.</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col md={4}>
//           <Card className="p-3">
//             <Card.Body>
//               <Card.Title>Flexible Trade Terms</Card.Title>
//               <Card.Text>We offer FAS, FOB, and CIF terms for seamless shipping.</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col md={4}>
//           <Card className="p-3">
//             <Card.Body>
//               <Card.Title>Sustainable Waste Solutions</Card.Title>
//               <Card.Text>Supporting eco-friendly recycling initiatives worldwide.</Card.Text>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Services;
