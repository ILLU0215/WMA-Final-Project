import React from "react";
import { useNavigate } from "react-router-dom";

function CarCard({ car }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    // Store the selected car in localStorage for the booking page
    localStorage.setItem("selectedCar", JSON.stringify(car));
    // Navigate to booking page
    navigate("/booking");
  };

  const getCarIcon = (type) => {
    switch(type.toLowerCase()) {
      case 'sedan': return '🚗';
      case 'suv': return '🚙';
      case 'luxury': return '🏎️';
      default: return '🚗';
    }
  };

  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} />
      <h3>{getCarIcon(car.type)} {car.name}</h3>
      <p>Type: {car.type}</p>
      <p className="price">💰 Rs. {car.price} / day</p>
      <button className="btn" onClick={handleBookNow}>📅 Book Now</button>
    </div>
  );
}

export default CarCard;
