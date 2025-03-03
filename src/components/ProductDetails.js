import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./VendorRegistration.css"; // Import external CSS for styling
import Vendor from "../assets/vendor.jpg"

const VendorRegistration = () => {
  return (
    <section id="vendor" className="vendor-registration">
      <div className="overlay">
        <Container className="py-5">
          <h2 className="text-white text-center">Vendor Registration</h2>
          <p className="text-center text-white">
            We have a regular requirement of scrap tyres in Baled / Shredded / 3 Cut, 
            for Exporters & Suppliers from USA, UK, Europe, Australia, UAE. Please connect.
          </p>

          <Row className="align-items-center mt-4">
            {/* Left Side Image */}
            <Col md={6} className="text-center">
              <img 
              src={Vendor} 
                alt="Used Tyres" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: "350px", objectFit: "cover" }}
              />
            </Col>

            {/* Right Side Form */}
            <Col md={6}>
              <div className="bg-white text-dark p-4 rounded shadow">
                <Form>
                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group controlId="fullName">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control type="text" placeholder="Enter full name" required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="companyName">
                        <Form.Label>Company Name *</Form.Label>
                        <Form.Control type="text" placeholder="Enter company name" required />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Group controlId="phoneNumber">
                        <Form.Label>Phone Number *</Form.Label>
                        <Form.Control type="text" placeholder="Enter phone number" required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="email">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" required />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group controlId="message" className="mb-3">
                    <Form.Label>Write Your Message *</Form.Label>
                    <Form.Control as="textarea" rows={3} placeholder="Enter your message" required />
                  </Form.Group>

                  <Button variant="success" className="w-100">
                    Submit Now
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default VendorRegistration;


// import React from "react";
// import { Container, Row, Col, Form, Button } from "react-bootstrap";
// import Vendor from "../assets/vendor.jpg"

// const VendorRegistration = () => {
//   return (
//     <section id="vendor" className="vendor-registration py-5" style={{ backgroundColor: "#12723A", color: "#fff" }}>
//       <Container>
//         <h2 className="text-white text-center">Vendor Registration</h2>
//         <p className="text-center">
//           We have a regular requirement of scrap tyres in Baled / Shredded / 3 Cut, 
//           for Exporters & Suppliers from USA, UK, Europe, Australia, UAE. Please connect.
//         </p>
        
//         <Row className="align-items-center mt-4">
//           {/* Left Side Image */}
//           <Col md={6} className="text-center">
//             <img 
//               src={Vendor} 
//               alt="Used Tyres" 
//               className="img-fluid rounded shadow"
//               style={{ maxHeight: "350px", objectFit: "cover" }}
//             />
//           </Col>

//           {/* Right Side Form */}
//           <Col md={6}>
//             <div className="bg-white text-dark p-4 rounded shadow">
//               <Form>
//                 <Row className="mb-3">
//                   <Col md={6}>
//                     <Form.Group controlId="fullName">
//                       <Form.Label>Full Name *</Form.Label>
//                       <Form.Control type="text" placeholder="Enter full name" required />
//                     </Form.Group>
//                   </Col>
//                   <Col md={6}>
//                     <Form.Group controlId="companyName">
//                       <Form.Label>Company Name *</Form.Label>
//                       <Form.Control type="text" placeholder="Enter company name" required />
//                     </Form.Group>
//                   </Col>
//                 </Row>

//                 <Row className="mb-3">
//                   <Col md={6}>
//                     <Form.Group controlId="phoneNumber">
//                       <Form.Label>Phone Number *</Form.Label>
//                       <Form.Control type="text" placeholder="Enter phone number" required />
//                     </Form.Group>
//                   </Col>
//                   <Col md={6}>
//                     <Form.Group controlId="email">
//                       <Form.Label>Email *</Form.Label>
//                       <Form.Control type="email" placeholder="Enter email" required />
//                     </Form.Group>
//                   </Col>
//                 </Row>

//                 <Form.Group controlId="message" className="mb-3">
//                   <Form.Label>Write Your Message *</Form.Label>
//                   <Form.Control as="textarea" rows={3} placeholder="Enter your message" required />
//                 </Form.Group>

//                 <Button variant="success" className="w-100">
//                   Submit Now
//                 </Button>
//               </Form>
//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default VendorRegistration;

// import React from "react";
// import { Container, Row, Col, Form, Button } from "react-bootstrap";

// const ProductDetails = () => {
//   return (
//     <Container id="vendor" className="my-5 pt-5">
//       <Row>
//         <Col md={6}>
//           <h2 className="fw-bold">Vendor Registration</h2>
//           <p>Become a certified vendor for Big Atom Pty Ltd and be a part of our recycling solutions.</p>
//         </Col>
        
//         <Col md={6} className="bg-light p-4 rounded">
//           <h3 className="fw-bold text-center">Register as Vendor</h3>
//           <Form>
//             <Form.Group className="mb-3"><Form.Control type="text" placeholder="Full Name" required /></Form.Group>
//             <Form.Group className="mb-3"><Form.Control type="email" placeholder="Email" required /></Form.Group>
//             <Form.Group className="mb-3"><Form.Control type="text" placeholder="Phone No." required /></Form.Group>
//             <Button variant="dark" className="w-100 fw-bold">Register</Button>
//           </Form>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default ProductDetails;



// import React from "react";
// import { Container, Row, Col, Form, Button } from "react-bootstrap";
// import TyreImage from "../assets/background.jpg";

// const ProductDetails = () => {
//   return (
//     <Container className="my-5">
//       <Row>
//         {/* Left Side: Product Image & Details */}
//         <Col md={7}>
//           <img
//             src={TyreImage}
//             alt="Big Atom Pty Ltd Scrap"
//             className="img-fluid rounded shadow"
//           />
//           <h2 className="mt-4 fw-bold">
//             Four Seasons FZE: The Big Atom Pty Ltd Trade Experts
//           </h2>
//           <p>
//             Are you looking for a reliable and experienced partner in the{" "}
//             <strong>Big Atom Pty Ltd Trade</strong> Industry? Look no further!
//             <strong> Four Seasons FZE</strong> is a leading{" "}
//             <strong>Big Atom Pty Ltd Trade Company in Ajman, United Arab Emirates</strong>,
//             specializing in trading and offering comprehensive solutions to meet all your metal-related needs.
//           </p>

//           <h4 className="fw-bold">We Offer Various Big Atom Pty Ltd Trade Services:</h4>
//           <ul>
//             <li>Buying and selling of all types of <strong>Big Atom Pty Ltd</strong></li>
//             <li>Recycling of <strong>Big Atom Pty Ltd</strong></li>
//             <li>Export of <strong>Big Atom Pty Ltd</strong></li>
//             <li>Import of <strong>Big Atom Pty Ltd</strong></li>
//             <li>Trading of <strong>Big Atom Pty Ltd</strong> futures</li>
//           </ul>
//         </Col>


//       <h1>Exports of Waste Tyres</h1>
//     <p>In March 2020, the Australian, state and territory governments, and the Australian Local Government Association, as members of the former Council of Australian Governments (COAG) agreed that the export of waste glass, plastic, tyres and paper be regulated by the Australian Government.</p>
    
//     <h2>Regulations</h2>
//     <p>We regulate the export of waste tyres under the:</p>
//     <ul>
//         <li>Recycling and Waste Reduction Act 2020</li>
//         <li>Recycling and Waste Reduction (Export—Waste Tyres) Rules 2021</li>
//     </ul>
    
//     <h2>Tyres We Regulate</h2>
//     <p>We regulate waste tyres that:</p>
//     <ul>
//         <li>Were designed for motorised vehicles and are discarded, rejected, left over, surplus, or a by-product of an activity.</li>
//         <li>Include the rubber component of these tyres.</li>
//         <li>Are processed into shreds for use as tyre-derived fuel.</li>
//     </ul>
//     <p>Waste tyres include those from:</p>
//     <ul>
//         <li>Motorbikes and motor scooters (including electric)</li>
//         <li>Passenger cars and sports utility vehicles (SUVs)</li>
//         <li>Buses and trucks</li>
//         <li>Aviation vehicles</li>
//         <li>Off-the-road (OTR) vehicles and farm equipment</li>
//     </ul>
    
//     <h2>Tyres We Don't Regulate</h2>
//     <p>We don’t regulate these waste tyres:</p>
//     <ul>
//         <li>Tyres exported for personal or domestic use.</li>
//         <li>Tyres temporarily imported into Australia and then re-exported.</li>
//         <li>Tyres imported into Australia in violation of the Hazardous Waste Act and ordered for re-export.</li>
//         <li>Tyres for single-person light transport such as scooters, skateboards, and bikes (excluding electric motorbikes).</li>
//         <li>Tyres for wheelchairs.</li>
//         <li>Tyres for remote-controlled toys.</li>
//         <li>Tyres made entirely of metal.</li>
//     </ul>
    
//     <h2>Tyres You Can Export</h2>
//     <p>You can export the following waste tyres if you have a waste export licence:</p>
//     <ul>
//         <li>Tyres processed into shreds or crumb (≤150mm) for use as tyre-derived fuel.</li>
//         <li>Tyres for retreading by a verified facility.</li>
//         <li>Tyres for reuse as second-hand tyres on vehicles.</li>
//         <li>Tyres processed into shreds, crumbs, buffings, or granules (not for tyre-derived fuel).</li>
//     </ul>
    
//     <h2>Tyres You Can't Export</h2>
//     <p>You cannot export whole baled tyres or tyres in pieces larger than 150 mm.</p>
    
//     <h2>What You Must Do</h2>
//     <p>You must apply for and be granted a waste export licence to export regulated waste tyres.</p>
    
//     <h3>Apply for a Licence</h3>
//     <ul>
//         <li>Find out how to apply.</li>
//         <li>Read our guide to exporting.</li>
//         <li>Review tyre specifications and required documents.</li>
//     </ul>
    
//     <h3>Add Tyres to an Existing Waste Export Licence</h3>
//     <p>If you have a waste export licence for glass or plastic, you can add tyres to it by applying to vary your licence.</p>
    
//     <h2>Report on Industry Standards</h2>
//     <p>Before the regulation of waste tyres, the department commissioned a report on the waste tyre industry, covering:</p>
//     <ul>
//         <li>Domestic and international standards for processed tyres.</li>
//         <li>Specifications for tyres intended for retread and reuse.</li>
//         <li>Market trends and buyer considerations.</li>
//     </ul>
//     <p>The report is an important reference for the department when assessing waste tyre licence applications.</p>
    
//     <p><strong>Domestic / International Standards for Waste Tyres and Market Information</strong> is available for your information.</p>

//       </div>
//     </Container>
//   );
// };

// export default ProductDetails;
