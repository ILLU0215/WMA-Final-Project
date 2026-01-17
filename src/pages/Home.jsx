import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* 🔽 BACKGROUND VIDEO */}
      <video autoPlay loop muted className="bg-video">
        <source src="/assets/video/car.mp4" type="video/mp4" />
      </video>

      <div className="hero">
        <h2>🚗 Rent Your Dream Car</h2>
        <p>💰 Affordable • 🛡️ Reliable • 🚀 Fast</p>
        <Link to="/cars" className="btn">🚙 Rent Now</Link>
      </div>
    </div>
  );
}

export default Home;
