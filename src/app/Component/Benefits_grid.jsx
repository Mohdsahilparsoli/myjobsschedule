import React from "react";
import "../assets/css/sections.css";
import Image from "next/image";
import { FaBusinessTime, FaCalendarCheck, FaRoute, FaSackDollar } from "react-icons/fa6";

const BENEFITS = [
  {
    icon: FaCalendarCheck,
    title: "Save 30+ Minutes of Scheduling Per Appointment",
    text: "Eliminate the endless calls, texts, and manual route-checking. Clients see your real availability and book online in seconds.",
  },
  {
    icon: FaRoute,
    title: "Cut Hours of Traffic Every Week",
    text: "Your first booking sets your zone for the day. Every appointment after that stays nearby, slashing drive time, fuel costs, and vehicle wear.",
  },
  {
    icon: FaSackDollar,
    title: "Fit More Inspections, Earn More",
    text: "Less admin work and less windshield time means you can easily add an extra inspection or two each week—boosting your revenue without working longer days.",
  },
  {
    icon: FaBusinessTime,
    title: "Show Up On Time, Every Time",
    text: "Predictable, tight routes keep you punctual, reduce cancellations, and leave a more professional impression on agents and homebuyers.",
  },
];

const Benefits_grid = () => (
  <section className="site-section">
    <div className="container">
      <h2 className="fs-70 section-title">
        Why It Works Better
        <span>
          <Image src="/greenwave.png" alt="" width={293} height={174} />
        </span>
      </h2>
      <div className="info-grid two">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <div className="info-card" key={title}>
            <Icon className="info-icon" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits_grid;
