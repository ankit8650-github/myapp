import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import UsedTyreImage from "../assets/usedtyres.jpg";

const AboutUs = () => {
  return (
    <div id="about" className="container my-5 pt-5">
      <div className="row">
        {/* Image */}
        <div className="col-md-4">
          <img src={UsedTyreImage} alt="Used Tyres" className="img-fluid rounded" />
        </div>

        {/* About Us Content */}
        <div className="col-md-4">
          <h2>About Us</h2>
          <p style={{ textAlign: "justify" }}>
            Big Atom Pty Ltd is a leading Australian company specializing in the export of shredded waste tires.
            We are committed to sustainable waste management solutions by supplying high-quality processed tire materials
            to global markets at the best prices.
          </p>
        </div>

        {/* Quote Form */}
        <div 
          className="col-md-4 p-4 rounded"
          style={{
            background: "#fff",
            border: "1px solid #ddd",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
          }}
        >
          <h2>Request a Quote</h2>
          <form>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Name" />
            </div>
            <div className="mb-3">
              <input type="email" className="form-control" placeholder="Email" />
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Phone No." />
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Company Name" />
            </div>
            <div className="mb-3">
              <textarea className="form-control" placeholder="Message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

