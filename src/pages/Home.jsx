import React from "react";
import heroImage from "../assets/hero.jpg";

const Home = () => (
  <div className="home-page">
    <img src={heroImage} alt="Cafe Deli" className="hero-image"/>
    <h1>Welcome to Café Deli</h1>
    <p>Fresh food, fresh vibes.</p>
  </div>
);

export default Home;
