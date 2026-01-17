import React from "react";
import { Link } from "react-router-dom";
import CarList from "../components/CarList";

function Cars() {
  return (
    <div className="cars-section">
      <h2>🚙 Available Cars</h2>
      <CarList />
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/booking" className="btn">
          📅 Go to Booking
        </Link>
      </div>
    </div>
  );
}

export default Cars;
