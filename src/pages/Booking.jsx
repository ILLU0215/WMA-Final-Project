import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BookingForm from "../components/BookingForm";

function Booking() {
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    // Retrieve selected car from localStorage
    const storedCar = localStorage.getItem("selectedCar");
    if (storedCar) {
      setSelectedCar(JSON.parse(storedCar));
    }
  }, []);

  return (
    <div className="booking-section">
      <h2>📅 Booking</h2>
      <BookingForm car={selectedCar} />
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/cars" className="btn">
          🚙 Back to Cars
        </Link>
      </div>
    </div>
  );
}

export default Booking;
