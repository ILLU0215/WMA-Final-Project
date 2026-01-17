import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function BookingForm({ car }) {
  const [days, setDays] = useState(1);
  const navigate = useNavigate();

  if (!car) return (
    <div className="booking-form">
      <h3>🚗 No Car Selected</h3>
      <p>Please select a car from the <Link to="/cars">Cars page</Link> first.</p>
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/cars" className="btn">
          🚙 Browse Cars
        </Link>
      </div>
    </div>
  );

  const total = days * car.price;

  const submitBooking = () => {
    const booking = { car: car.name, days, total };
    localStorage.setItem("booking", JSON.stringify(booking));
    alert("Booking Successful!");
    
    // Clear selected car from localStorage
    localStorage.removeItem("selectedCar");
    
    // Navigate to home page after successful booking
    navigate("/");
  };

  return (
    <div className="booking-form">
      <h3>🚗 {car.name}</h3>
      <p>💰 Price per day: Rs. {car.price}</p>

      <input
        type="number"
        min="1"
        value={days}
        onChange={e => setDays(e.target.value)}
        placeholder="📅 Number of days"
      />

      <p>💳 Total Price: Rs. {total}</p>
      <button className="btn" onClick={submitBooking}>✅ Confirm Booking</button>
    </div>
  );
}

export default BookingForm;
