import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import missionIcon from "../assets/mission.png";
import TradeIcon from "../assets/trade.jpg";
import Quality from "../assets/quality.jpg";
import Eco from "../assets/eco.jpg";
import UsedTyreImage from "../assets/used-tyres-image.webp";

const Services = () => {
  return (
    <Container id="products" className="my-5">
      {/* Section Heading */}
      <h1 className="text-center">Our Services</h1>
      <p className="text-center"style={{textAlign:"justify"}}>
        We are looking for long-term collaborations with tire recyclers in Australia for the procurement of shredded tires. We offer door pickup and take care of all the paperwork, ensuring a smooth and hassle-free process. Feel free to connect with us to discuss further.
      </p>

      <Row className="align-items-center mt-4">
        {/* Image Column */}
        <Col md={6} className="text-center">
          <img
            src={UsedTyreImage}
            alt="Used Tyres"
            className="img-fluid rounded"
            style={{ maxWidth: "100%", height: "auto" }}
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
          <p>High-quality shredded tires for industrial applications.</p>
        </Col>

        {/* Mission Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={missionIcon} alt="Mission Icon" style={{ height: "125px", objectFit: "cover" }} />
          </Card>
        </Col>

        {/* Vision */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Vision</h3>
          <p>Operating on FAS, FOB, and CIF terms to ensure smooth international shipments.</p>
        </Col>

        {/* Vision Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={TradeIcon} alt="Vision Icon" style={{ height: "125px", objectFit: "cover" }} />
          </Card>
        </Col>
      </Row>

      {/* Quality & Eco-Friendly Section */}
      <Row className="align-items-center text-center text-md-start">
        {/* High Quality */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">High-quality shredded tires</h3>
          <p>High-quality shredded tires for industrial applications.</p>
        </Col>

        {/* High Quality Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={Quality} alt="Quality Icon" style={{ height: "125px", objectFit: "cover" }} />
          </Card>
        </Col>

        {/* Eco Friendly */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Sustainable Waste Solutions</h3>
          <p>To be global in the recycling chain, uniting industrial and consumer sectors.</p>
        </Col>

        {/* Eco Friendly Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={Eco} alt="Eco Friendly" style={{ height: "125px", objectFit: "cover" }} />
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Services;
