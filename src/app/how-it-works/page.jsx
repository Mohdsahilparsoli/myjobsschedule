import React from "react";
import "../assets/css/sections.css";
import Header from "../Component/Header";
import Iner_banner from "../Component/Iner_banner";
import Footer from "../Component/Footer";
import SearchAndBook from "../Component/SearchAndBook";
import ZoneMap from "../Component/ZoneMap";
import BookingCard from "../Component/BookingCard";

// SEO Metadata
export const metadata = {
  title: 'How My Job Schedule Works | Smart Scheduling for Home Inspectors',
  description: 'Discover how our smart scheduling system helps home inspectors plan their day efficiently. Reduce travel time, stay focused in one area, and earn more without extra hours.',
  robots: 'noindex, nofollow',
};

const STEPS = [
  {
    title: "Set your service zones",
    text: "Split the area you cover into the zones that make sense for you. You decide where you work and where you don’t.",
    visual: (
      <ZoneMap variant="zones" label="City map divided into four service zones: North, East Side, Downtown and South" />
    ),
  },
  {
    title: "First booking locks the area for the day",
    text: "When your first client books an East Side home on Tuesday, Tuesday becomes an East Side day. The other zones close for that day on their own.",
    visual: (
      <ZoneMap variant="locked" label="The same map with one booking on the East Side, which stays open while the other zones are greyed out" />
    ),
  },
  {
    title: "Clients book nearby slots automatically",
    text: "Clients in that area see your open times and book online. Your day fills with stops close to each other, without calls or route-checking.",
    visual: <BookingCard />,
  },
];

const page = () => {
  return (
    <>
      <Header />
      <Iner_banner
        text="How My Job Schedule Works"
        sub_text="Three steps keep each workday in one area, so you drive less and inspect more."
      />
      <section className="site-section">
        <div className="container">
          {STEPS.map(({ title, text, visual }, index) => (
            <div className="flow-step" key={title}>
              <div>
                <span className="flow-number">{index + 1}</span>
                <h2 className="fs-40">{title}</h2>
                <p>{text}</p>
              </div>
              <div className="flow-visual">{visual}</div>
            </div>
          ))}
        </div>
      </section>
      <SearchAndBook
        title="Ready to get started?"
        pera="Set your zones today and let your first booking plan the rest of the day."
        bg="/carpentry.webp"
      />
      <Footer />
    </>
  );
};

export default page;
