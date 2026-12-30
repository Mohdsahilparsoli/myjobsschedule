import React from "react";
import "../assets/css/sections.css";
import Link from "next/link";
import { FaCalendarCheck, FaMapLocationDot, FaUserCheck } from "react-icons/fa6";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Iner_banner from "../Component/Iner_banner";
import SearchAndBook from "../Component/SearchAndBook";
import { CALENDAR_INTEGRATIONS } from "../config/site";
export const metadata = {
  title: 'Features That Save Your Time | Smart Tools for Home Inspectors',
  description: 'Explore powerful features designed to help home inspectors save time, reduce driving, and complete more inspections each week. Work smarter with efficient, automated scheduling tools.',
  robots: 'noindex, nofollow',
};

const CATEGORIES = [
  {
    icon: FaMapLocationDot,
    title: "Smart Zone Routing",
    text: "Keep every workday in one part of town.",
    points: [
      "Choose the zones where you want to work",
      "The first booking sets the area for the day",
      "Later bookings that day stay nearby",
    ],
  },
  {
    icon: FaUserCheck,
    title: "Self-Serve Client Booking",
    text: "Let clients book without calls or texts.",
    points: [
      "Share your online booking link",
      "Clients see your real availability",
      "Confirmations go out by email",
    ],
  },
  {
    icon: FaCalendarCheck,
    title: "Calendar & Reminders",
    text: "Know where you need to be, and when.",
    points: [
      "Bookings sync with your calendar",
      "Automated reminders before each job",
      "A clear daily view of your appointments",
    ],
  },
];

const page = () => {
  return (
    <>
      <Header />
      <Iner_banner
        text="Features That Save Your Time"
        sub_text="Everything you need to drive less, book faster, and stay on schedule. Every seat includes every feature."
      />

      <section className="site-section">
        <div className="container">
          <div className="info-grid">
            {CATEGORIES.map(({ icon: Icon, title, text, points }) => (
              <div className="info-card" key={title}>
                <Icon className="info-icon" aria-hidden="true" />
                <h2 className="fs-35">{title}</h2>
                <p>{text}</p>
                <ul className="check-list">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="integrations">
            {CALENDAR_INTEGRATIONS.length > 0 ? (
              <>
                <h3>Works with the calendar you already use</h3>
                <ul>
                  {CALENDAR_INTEGRATIONS.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>
                Want to check your calendar is supported?{" "}
                <Link href="/contact-us">
                  <strong>Ask our team</strong>
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </section>

      <SearchAndBook
        title="Make your schedule work for you"
        pera="Stay organized, drive less, and complete more inspections every week."
        bg="/working.webp"
      />
      <Footer />
    </>
  );
};

export default page;
