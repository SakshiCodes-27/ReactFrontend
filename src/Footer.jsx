import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Footer.css";  

function Footer() {
  return (
    <footer className="footer bg-dark text-light pt-4 pb-3">
      <div className="container">
        <div className="row text-center text-md-start">

          <div className="col-md-4 mb-3">
            <h5>Address</h5>
            <p>96 East Street,Chhatrapati Square,Nagpur,Maharashtra...</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Details</h5>
            <p>Opening Time: 10AM - 11PM</p>
          </div>                                        

          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>
            <p>+91 9876543210</p>
            <p>foodymoody@gmail.com</p>
          </div>

        </div>

        <div className="text-center small mt-3">
          © 2025 Food Website. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

