import React from "react";
import "../assets/css/sections.css";
import CtaButton from "./CtaButton";
import { SEAT_PRICING } from "../config/site";

const INCLUDED = [
  "Unlimited appointments",
  "“One Area Per Day” smart zone routing",
  "Online self-serve booking link",
  "Calendar sync & automated job reminders",
];

const FAQ = [
  [
    "What does “Early Adopter Pricing for Life” mean?",
    "Sign up now and your $19.95/seat rate (plus any volume discounts) is locked in for as long as your account stays active—even when we raise prices for new customers later.",
  ],
  [
    "How does the “One Area Per Day” scheduling actually work?",
    "When your first client books for the day, the system automatically restricts remaining open slots for that day to nearby zones you’ve defined—keeping your route tight without manual work.",
  ],
  [
    "Are there any limits on how many appointments I can book?",
    "No. Every seat includes unlimited appointments, so you’ll never be penalized or charged extra during your busy season.",
  ],
  [
    "Does this sync with my current calendar?",
    "Yes, bookings sync directly with your existing calendar so you never have to worry about double-booking.",
  ],
  [
    "Can I cancel or adjust my seats anytime?",
    "Yes, you can add or remove team members or cancel at any time with no long-term contracts.",
  ],
];

const Pricing = () => (
  <>
    <section className="site-section">
      <div className="container">
        <div className="seat-table-wrap">
          <table className="seat-table">
            <thead>
              <tr>
                <th scope="col">Team Size</th>
                <th scope="col">Price Per Seat</th>
                <th scope="col">Volume Discount</th>
              </tr>
            </thead>
            <tbody>
              {SEAT_PRICING.map(({ from, size, price, discount }) => (
                <tr key={from}>
                  <th scope="row">{size}</th>
                  <td className="seat-price">
                    {price} <small>/ mo</small>
                  </td>
                  <td>{discount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="seat-note">
          Reach 5 or 10 seats and the lower rate applies to every seat, not just
          the additional ones.
        </p>
        <div className="seat-includes">
          <div>
            <h3>Included with every seat</h3>
            <ul className="check-list">
              {INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <CtaButton />
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="container">
        <h2 className="fs-70 section-title">Pricing Questions</h2>
        <div className="faq-list">
          {FAQ.map(([question, answer]) => (
            <details key={question} open>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Pricing;
