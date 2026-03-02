import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";
import "./Pagination.css";   // ✅ pagination styles added
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <section className="about-section py-5 text-center">
      <div className="container">

        {/* Title */}
        <h2 className="display-4 fw-bold mb-3 text-primary">About Us</h2>
        <p className="lead mb-4 text-secondary fst-italic">
          We cook with love and deliver with care!
        </p>

        {/* Image */}
        <img
          src="/foodymoody.jpg"
          alt="Delicious home-cooked meal"
          className="img-fluid rounded mb-4 shadow-sm"
        />

        {/* Text */}
        <h4 className="fw-bold mb-3 text-dark">Hello! We are Foody Moody</h4>
        <p className="fs-5 mb-2 text-muted">
          No fancy restaurants, no big prices — just fresh ingredients and friendly service.
        </p>
        <p className="fs-5 mb-4 text-muted">
          Every dish is made with care, and we deliver it fast so you can enjoy it hot.
          We love seeing smiles on our customer’s faces — that’s what keeps us going!
        </p>

        {/* Button */}
        {/* <button className="btn btn-success btn-lg rounded-pill mb-5">
          Learn More
        </button> */}

        {/* PAGINATION */}
        {/* <div className="pagination-wrapper">
          <button
            className="circle-btn"
            onClick={() => navigate("/snacks")}
          >
            ❮
          </button>

          <span className="page-number">4 / 4</span>

          <button
            className="circle-btn"
            onClick={() => navigate("/cart")}
          >
            ❯
          </button>
        </div> */}

      </div>
    </section>
  );
}

export default About;
