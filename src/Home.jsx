import React, { useEffect, useState } from "react";
import "./Home.css";
import Footer from "./Footer";
import SearchBar from "./SearchBar";

const images = [


  "/h5.jpg",
  "/h2.jpg",
  "/h7.jpg",
  "/home4.jpg",
  "/home2.jpg",
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <SearchBar />

      <div className="home-page">
        {/* Background Carousel */}
        <div className="custom-carousel">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              className={`carousel-img ${index === current ? "active" : ""}`}
              alt="food"
            />
          ))}
        </div>

        <div className="overlay"></div>

        <div className="home-content">
          <h1 className="display-2 fw-bold text-white">Welcome to Foody Moody</h1>
          <p className="fs-4 mt-3 text-white">
            Delicious food delivered fresh & fast.
          </p>
        </div>
      </div>

      {/* EXPLORE FOODS */}
      <section className="explore-section">
        <h2>Explore Foods</h2>

        <div className="explore-cards">
          <a href="/veg" className="explore-card">
            <img src="/Vegimg.jpg" alt="Veg Food" />
            <h4>Veg</h4>
            <p>Fresh & healthy vegetarian dishes</p>
          </a>

          <a href="/nonveg" className="explore-card">
            <img src="/nonveg.jpg" alt="Non Veg Food" />
            <h4>Non-Veg</h4>
            <p>Juicy & spicy non-veg specials</p>
          </a>

          <a href="/snacks" className="explore-card">
            <img src="/snack.jpg" alt="Snacks" />
            <h4>Snacks</h4>
            <p>Quick bites & evening snacks</p>
          </a>

          <a href="/beverages" className="explore-card">
            <img src="/beverage.jpg" alt="Beverages" />
            <h4>Beverages</h4>
            <p>Cool drinks & refreshing shakes</p>
          </a>
        </div>
      </section>

      {/* OUR MENU */}
      <section className="menu-marquee">
        <h2>Our Menu</h2>

        <div className="marquee">
          <div className="marquee-track">
            <img src="/m1.jpg" alt="menu" />
            <img src="/m2.jpg" alt="menu" />
            <img src="/m3.jpg" alt="menu" />
            <img src="/m4.jpg" alt="menu" />
            <img src="/m5.jpg" alt="menu" />
            <img src="/m6.jpg" alt="menu" />
            <img src="/m7.jpg" alt="menu" />
            <img src="/m8.jpg" alt="menu" />
            <img src="/m9.jpg" alt="menu" />

            {/* duplicate for infinite loop */}
            <img src="/m1.jpg" alt="menu" />
            <img src="/m2.jpg" alt="menu" />
            <img src="/m3.jpg" alt="menu" />
            <img src="/m4.jpg" alt="menu" />
            <img src="/m5.jpg" alt="menu" />
            <img src="/m6.jpg" alt="menu" />
            <img src="/m7.jpg" alt="menu" />
            <img src="/m8.jpg" alt="menu" />
            <img src="/m9.jpg" alt="menu" />
          </div>
        </div>
      </section>

      {/* OUR SPECIAL COOKS */}
      <section className="cooks-section">
        <h2>Our Special Cooks</h2>

        <div className="cooks">
          <div className="cook-card">
            <img src="/chef1.jpg" alt="Chef Rahul" />
            <h4>Chef Rahul</h4>
            <p>Expert in North Indian & Punjabi cuisine with 10+ years experience.</p>
          </div>

          <div className="cook-card">
            <img src="/neha.jpg" alt="Chef Neha" />
            <h4>Chef Neha</h4>
            <p>Specialist in healthy veg meals & modern fusion dishes.</p>
          </div>

          <div className="cook-card">
            <img src="/aman.jpg" alt="Chef Aman" />
            <h4>Chef Aman</h4>
            <p>Master of spicy non-veg & Mughlai delicacies.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;




