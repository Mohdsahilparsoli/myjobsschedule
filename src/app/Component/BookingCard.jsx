import React from "react";
import "../assets/css/visuals.css";

const DAYS = [["Mon", "North"], ["Tue", "East Side"], ["Wed", "Open"], ["Thu", "South"]];
const SLOTS = [["9:00 AM", "booked"], ["11:00 AM", ""], ["1:30 PM", "picked"], ["4:00 PM", ""]];

// Illustration of the client booking screen, with sample data.
const BookingCard = () => (
  <div
    className="booking-card"
    role="img"
    aria-label="Sample booking screen for Apex Home Inspections: Tuesday is an East Side day, and a nearby client picks the 1:30 PM slot"
  >
    <div aria-hidden="true">
      <div className="booking-card-head">
        <strong>Apex Home Inspections</strong>
        <span>Book your inspection</span>
      </div>
      <div className="booking-card-body">
        <div className="booking-card-label">Choose a day</div>
        <div className="booking-card-days">
          {DAYS.map(([day, zone]) => (
            <span key={day} className={day === "Tue" ? "on" : ""}>
              <b>{day}</b>
              {zone}
            </span>
          ))}
        </div>
        <div className="booking-card-label">Tuesday times near you</div>
        <div className="booking-card-slots">
          {SLOTS.map(([time, state]) => (
            <span key={time} className={state}>
              {time}
              {state === "booked" && <small>Booked</small>}
            </span>
          ))}
        </div>
        <div className="booking-card-confirm">Confirm 1:30 PM</div>
      </div>
    </div>
  </div>
);

export default BookingCard;
