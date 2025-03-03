import React from "react";
import { Container, Row, Col ,Card} from "react-bootstrap";
import missionIcon from "../assets/mission.png"; 
import TradeIcon from "../assets/trade.jpg"; 
import Quality from "../assets/quality.jpg"; 
import Eco from "../assets/eco.jpg"; 


const WhyChooseUs = () => {

  return (
    <Container id="products" className="my-5">
      <Row className="align-items-center text-center text-md-start mt-5">
        {/* Best Pricing */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Best Pricing</h3>
          <p>Competitive rates for shredded waste tire exports.</p>
        </Col>

        {/* Price Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={missionIcon} alt="Mission Icon" />
          </Card>
        </Col>


        {/* Vision */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Reliable Supply Chain</h3>
          <p>Consistent and high-quality shipments.</p>
        </Col>
        {/* Supply Chain Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={TradeIcon} alt="Vision Icon" />
          </Card>
        </Col>
      </Row>


      {/* Global Expertise & Vision in a Single Row */}
      <Row className="align-items-center text-center text-md-start">
        {/* Mission */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Global Expertise</h3>
          <p>Strong experience in international trade and logistics.</p>
        </Col>

        {/* High Quality Icon */}
        <Col md={2} className="mb-4 d-flex justify-content-center">
          <Card className="icon-card">
            <Card.Img src={Quality} alt="Mission Icon" />
          </Card>
        </Col>


        {/* Eco friendly */}
        <Col md={4} className="mb-4">
          <h3 className="fw-bold text-primary">Eco-Friendly Operation</h3>
          <p>Promoting sustainability in the recycling industry.</p>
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

export default WhyChooseUs;
