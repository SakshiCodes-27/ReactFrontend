import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="container text-center">
            <h1 className="hero-title">
              Crafting Memorable Food Experiences
            </h1>

            <p className="hero-subtitle">
              Fresh Ingredients • Passionate Service • Fast Delivery
            </p>

            <button className="btn hero-btn">
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="story-section py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-5 mb-4 mb-lg-0">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="Restaurant"
                className="story-img"
              />
            </div>

            <div className="col-lg-7">
              <span className="section-tag">OUR JOURNEY</span>

              <h2 className="section-title">
                More Than Food, We Deliver Happiness
              </h2>

              <p className="section-text">
                Foody Moody was founded with a simple mission: to serve
                delicious meals made from fresh ingredients while creating
                memorable experiences for our customers.
              </p>

              <p className="section-text">
                Every dish is carefully prepared by passionate chefs and
                delivered with care. Whether it's a quick lunch, family
                dinner, or late-night craving, we're here to make every
                meal special.
              </p>

              <div className="story-highlights">
                <div>✔ Fresh & Premium Ingredients</div>
                <div>✔ Hygienic Food Preparation</div>
                <div>✔ Quick Doorstep Delivery</div>
                <div>✔ Affordable & Delicious Meals</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features-section py-5">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-tag">WHY CHOOSE US</span>
            <h2 className="section-title">
              What Makes Us Special
            </h2>
          </div>

          <div className="row g-4">

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">🍔</div>
                <h5>Fresh Food</h5>
                <p>Prepared daily using premium ingredients.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">🚚</div>
                <h5>Fast Delivery</h5>
                <p>Hot and fresh meals delivered quickly.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">👨‍🍳</div>
                <h5>Expert Chefs</h5>
                <p>Crafting delicious recipes with passion.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">❤️</div>
                <h5>Customer First</h5>
                <p>Your satisfaction is always our priority.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-section py-5">
        <div className="container">

          <div className="row g-4">

            <div className="col-md-6">
              <div className="mission-card">
                <h3>🎯 Our Mission</h3>

                <p>
                  To deliver fresh, high-quality meals that bring joy
                  to every customer while maintaining exceptional service,
                  hygiene, and affordability.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mission-card">
                <h3>🚀 Our Vision</h3>

                <p>
                  To become the most trusted food destination by creating
                  unforgettable dining experiences for people everywhere.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">

          <div className="row text-center">

            <div className="col-6 col-md-3">
              <h2>10K+</h2>
              <p>Happy Customers</p>
            </div>

            <div className="col-6 col-md-3">
              <h2>150+</h2>
              <p>Food Items</p>
            </div>

            <div className="col-6 col-md-3 mt-4 mt-md-0">
              <h2>50+</h2>
              <p>Expert Chefs</p>
            </div>

            <div className="col-6 col-md-3 mt-4 mt-md-0">
              <h2>24/7</h2>
              <p>Fast Delivery</p>
            </div>

          </div>

        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="achievement-section py-5">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-tag">OUR ACHIEVEMENTS</span>

            <h2 className="section-title">
              Growing With Every Order
            </h2>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="achievement-card">
                <h3>🏆 Quality First</h3>

                <p>
                  Every meal is prepared using carefully selected
                  ingredients and strict quality standards.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="achievement-card">
                <h3>🚚 Fast Service</h3>

                <p>
                  Our efficient delivery system ensures food reaches
                  customers fresh and on time.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="achievement-card">
                <h3>❤️ Customer Trust</h3>

                <p>
                  Thousands of happy customers continue choosing
                  Foody Moody every day.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container text-center">

          <span className="section-tag cta-tag">
            START YOUR FOOD JOURNEY
          </span>

          <h2>Experience The Taste Of Excellence</h2>

          <p>
            From freshly prepared meals to lightning-fast delivery,
            Foody Moody is committed to serving unforgettable food
            experiences every single day.
          </p>

          <button className="btn cta-btn">
            Explore Menu
          </button>

        </div>
      </section>

    </div>
  );
}

export default About;