import React from "react";
import ZoneMap from "./ZoneMap";
import BookingCard from "./BookingCard";

const HeroVisual = () => (
  <div className="hero-visual">
    <figure className="hero-map">
      <figcaption className="bad">
        <strong>A scattered day</strong>
        <span>Back and forth across town</span>
      </figcaption>
      <ZoneMap variant="scattered" label="Map of five appointments spread across the whole city with long drives between them" />
    </figure>
    <figure className="hero-map">
      <figcaption className="good">
        <strong>One Area Per Day</strong>
        <span>Every stop in one neighborhood</span>
      </figcaption>
      <ZoneMap variant="clustered" label="Map of five appointments grouped in one neighborhood with a short route between them" />
    </figure>
    <BookingCard />
  </div>
);

export default HeroVisual;
