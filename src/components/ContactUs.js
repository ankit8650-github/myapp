import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import logo from "../assets/bigatom.jpg"; // Update the path to your logo

const ContactUs = () => {
  return (
    <Container id="contact" className="my-5">
      {/* Top Section - Business Card Style */}
      <Card className="shadow-lg border-0">
        <Row>
          {/* Left Side */}
          <Col md={5} className="p-4" style={{ backgroundColor: "#cfe2f3" }}>
            <img src={logo} alt="Big Atom Logo" className="mb-3" width="100%" height="220px" />
            {/* <h4 className="fw-bold">Mr. Chaitanya Sah</h4>
            <h4 className="fw-bold">Mr. Pankaj Bobby</h4>
            <p className="text-muted fw-bold">Director</p> */}
          </Col>

          {/* Right Side */}
          <Col md={7} className="p-4">
            <h3 className="fw-bold">Big Atom Pty Ltd</h3>
            <hr />
            <div className="d-flex align-items-center mb-3">
              <FaPhoneAlt className="me-3 text-primary" size={20} />
              <span>+61-0415451777 - Mr.  Ramsi</span>
            </div>
            <hr />
            <div className="d-flex align-items-center mb-3">
              <FaEnvelope className="me-3 text-primary" size={20} />
              <span>info@bigatom.com.au</span>
            </div>
            <div className="d-flex align-items-center">
              <FaMapMarkerAlt className="me-3 text-primary" size={20} />
              <span>146-148 Walker Street, Dandenong, VIC 3175, Australia.</span>
            </div>
          </Col>
        </Row>
      </Card>

      {/* Bottom Section - Website */}
      <Card className="mt-4 text-center shadow-sm border-0">
        <Card.Body className="p-4">
          <img src={logo} alt="Big Atom Logo" className="mb-3" height="50" />
          <h3 className="fw-bold">Big Atom Pty Ltd</h3>
          <div className="bg-light py-2 px-4 rounded-pill d-inline-block shadow-sm">
            <a href="https://bigatom.com.au" className="text-dark text-decoration-none fw-bold">
              bigatom.com.au
            </a>
            <hr/>
            <a href="mailto:bigatom.australia@gmail.com" className="text-dark text-decoration-none fw-bold">
            bigatom.australia@gmail.com</a>
            <hr/>
            <div className="d-flex align-items-center mb-3">
            <span><FaPhoneAlt className="me-2 text-primary" size={20} />
              +61-421960783</span>
              <span style={{paddingLeft:"11px"}}><FaPhoneAlt className="me-2 text-primary" size={20} />
              +61-0415950055</span>
            </div>
                        <div className="d-flex align-items-center mb-3">

              </div>
          </div>
          
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ContactUs;
