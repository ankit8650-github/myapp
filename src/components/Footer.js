import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3">
      {/* Request a Quote Button */}
      <div className="my-3">
        <button className="btn btn-success px-4 py-2">Request a Quote</button>
      </div>

      {/* Social Media Links */}
      <div className="mb-3">
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white mx-3"
        >
          <FaFacebook size={20} /> Facebook
        </a>

        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white mx-3"
        >
          <FaInstagram size={20} /> Instagram
        </a>

        <a
          href="https://www.twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white mx-3"
        >
          <FaTwitter size={20} /> Twitter
        </a>
      </div>

      {/* Footer Line */}
      <hr className="footer-line" />

      {/* Copyright Text */}
      <p>© 2025 Big Atom Pvt Ltd. All rights reserved.</p>
      <p>Designed By <a href="https://www.litostindia.in">Litost India</a>.</p>
    </footer>
  );
};

export default Footer;


// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-white text-center py-3">
//       <p>© 2025 Big Atom Pvt Ltd. All rights reserved.</p>
//     </footer>
//   );
// };

// export default Footer;
