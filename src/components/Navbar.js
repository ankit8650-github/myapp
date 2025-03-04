import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaMobileAlt } from "react-icons/fa";
import logo from "../assets/logo.png"; // Update path to your logo

const NavigationBar = () => {
  return (
    <Navbar expand="lg" fixed="top" className="bg-white shadow-sm py-3">
      <Container>
      {/* Logo Brand */}
        <Navbar.Brand href="#">
          <img src={logo} alt="Big Atom Pvt Ltd" height="80" />
        </Navbar.Brand>

        {/* Toggle Button for Mobile */}
        <Navbar.Toggle aria-controls="navbar-nav" />

        {/* Middle: Navigation Links */}
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto fw-bold">
            <Nav.Link href="#about" className="px-3 text-dark">About</Nav.Link>
            <Nav.Link href="#products" className="px-3 text-dark">Products</Nav.Link>
            <Nav.Link href="#vendor" className="px-3 text-dark">Vendor Registration</Nav.Link>
            <Nav.Link href="#whychooseus" className="px-3 text-dark">Why Choose Us</Nav.Link>
            <Nav.Link href="#contact" className="px-3 text-dark">Contact Us</Nav.Link>
          </Nav>
        </Navbar.Collapse>

        {/* Right: Phone Number & Icon */}
        <div className="d-flex align-items-center">
          <span className="fw-bold me-2">+91-9935055590</span>
          <FaMobileAlt size={20} />
        </div>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;

