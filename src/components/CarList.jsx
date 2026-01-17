import React from "react";
import CarCard from "./CarCard";
import cars from "../data/carsData";

function CarList() {
  return (
    <div className="car-list">
      {cars.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarList;
