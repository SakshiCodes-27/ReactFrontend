import React, { useEffect, useState } from "react";
import "./Home.css";
import Footer from "./Footer";
import SearchBar from "./SearchBar";

const images = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1600&q=80",
];

function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <SearchBar />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="carousel-container">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Food"
              className={`hero-image ${
                current === index ? "active" : ""
              }`}
            />
          ))}
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-badge">
            🍽 Fresh • Delicious • Fast
          </span>

          <h1>
            Taste The Best Food <br />
            In Town
          </h1>

          <p>
            Restaurant-quality meals prepared by expert chefs and
            delivered fresh to your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="/veg" className="btn-primary">
              Order Now
            </a>

            <a href="/about" className="btn-secondary">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* EXPLORE CATEGORIES */}
      <section className="categories-section">
        <div className="section-title">
          <span>OUR MENU</span>
          <h2>Explore Categories</h2>
        </div>

        <div className="categories-grid">
          <a href="/veg" className="category-card">
            <img src="/Vegimg.jpg" alt="Veg Food" />
            <div className="category-overlay">
              <h3>Vegetarian</h3>
            </div>
          </a>

          <a href="/nonveg" className="category-card">
            <img src="/nonveg.jpg" alt="Non Veg Food" />
            <div className="category-overlay">
              <h3>Non-Vegetarian</h3>
            </div>
          </a>

          <a href="/snacks" className="category-card">
            <img src="/snack.jpg" alt="Snacks" />
            <div className="category-overlay">
              <h3>Snacks</h3>
            </div>
          </a>

          <a href="/beverages" className="category-card">
            <img src="/beverage.jpg" alt="Beverages" />
            <div className="category-overlay">
              <h3>Beverages</h3>
            </div>
          </a>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="promise-section">
        <div className="section-title">
          <span>OUR PROMISE</span>
          <h2>Quality, Taste & Service You Can Trust</h2>
        </div>

        <div className="promise-container">
          <div className="promise-card">
            <div className="promise-icon">🥗</div>

            <h3>Fresh Ingredients</h3>

            <p>
              We source the freshest local ingredients to ensure
              every dish is packed with authentic flavor and quality.
            </p>
          </div>

          <div className="promise-card">
            <div className="promise-icon">👨‍🍳</div>

            <h3>Expertly Crafted</h3>

            <p>
              Our chefs bring years of culinary passion and
              authentic recipes to every plate we serve.
            </p>
          </div>

          <div className="promise-card">
            <div className="promise-icon">🚚</div>

            <h3>Fast & Friendly Delivery</h3>

            <p>
              Your food arrives hot, fresh and on time right at
              your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* OUR CHEFS */}
      <section className="cooks-section">
        <div className="section-title">
          <span>OUR TEAM</span>
          <h2>Meet Our Expert Chefs</h2>
        </div>

        <div className="cooks">
          <div className="cook-card">
            <img src="/chef1.jpg" alt="Chef Rahul" />

            <h4>Chef Rahul</h4>

            <p>
              Expert in North Indian and Punjabi cuisine with
              over 10 years of experience.
            </p>
          </div>

          <div className="cook-card">
            <img src="/neha.jpg" alt="Chef Neha" />

            <h4>Chef Neha</h4>

            <p>
              Specialist in healthy vegetarian meals and
              modern fusion recipes.
            </p>
          </div>

          <div className="cook-card">
            <img src="/aman.jpg" alt="Chef Aman" />

            <h4>Chef Aman</h4>

            <p>
              Master of Mughlai dishes, grilled specialties
              and spicy non-veg cuisine.
            </p>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="reviews-section">
        <div className="section-title">
          <span>TESTIMONIALS</span>
          <h2>What Our Customers Say</h2>
        </div>

        <div className="reviews-container">
          <div className="review-card">
            <div className="stars">★★★★★</div>

            <p>
              Amazing taste and quick delivery. Every meal
              feels fresh and full of flavour.
            </p>

            <h5>Priya Sharma</h5>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>

            <p>
              Excellent quality food and beautiful packaging.
              Definitely one of the best food services.
            </p>

            <h5>Rahul Verma</h5>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>

            <p>
              Affordable prices, delicious meals and friendly
              service. Highly recommended.
            </p>

            <h5>Sneha Patil</h5>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <h2>Ready To Enjoy Delicious Food?</h2>

        <p>
          Browse our menu and order your favourite meals today.
        </p>

        <a href="/veg" className="cta-btn">
          Order Now
        </a>
      </section>

      <Footer />
    </>
  );
}

export default Home;