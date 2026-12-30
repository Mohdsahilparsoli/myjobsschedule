import React from "react";
import "../assets/css/sections.css";
import Link from "next/link";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Iner_banner from "../Component/Iner_banner";
import Other_industries from "../Component/Other_industries";
import SearchAndBook from "../Component/SearchAndBook";
import ZoneMap from "../Component/ZoneMap";
import { OTHER_INDUSTRIES, PRIMARY_INDUSTRY } from "../config/industries";

export const metadata = {
  title: 'Industries Served By My Job Schedule | Smart Scheduling for Field Professionals',
  description:
    'My Job Schedule supports professionals who travel for on-site work, helping them reduce travel time, manage appointments, and deliver reliable service across multiple home and property service industries.',
  robots: 'noindex, nofollow',
};

const page = () => {
  return (
    <>
      <Header />
      <Iner_banner
        text="Industries Served By My Job Schedule"
        sub_text="Built first for home inspectors, and ready to adapt to other mobile service pros who work across wide territories."
      />

      <section className="site-section">
        <div className="container">
          <div className="primary-industry">
            <div>
              <p className="eyebrow">Built for you today</p>
              <h2 className="fs-70">{PRIMARY_INDUSTRY.name}</h2>
              <p>{PRIMARY_INDUSTRY.description}</p>
              <ul className="check-list">
                {PRIMARY_INDUSTRY.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {PRIMARY_INDUSTRY.href && (
                <Link href={PRIMARY_INDUSTRY.href}>
                  <strong>See how it works for {PRIMARY_INDUSTRY.name}</strong>
                </Link>
              )}
            </div>
            <div className="flow-visual">
              <ZoneMap
                variant="clustered"
                label="Map of five home inspections grouped in one neighborhood"
              />
            </div>
          </div>

          <h2 className="fs-70 section-title">Adaptable to Your Field</h2>
          <p className="section-lead">
            The same zone-based scheduling can be adapted, with minor changes,
            for other businesses that travel from job to job.
          </p>
          <div className="info-grid">
            {OTHER_INDUSTRIES.map(({ slug, name, icon: Icon, description, href }) => (
              <div className="info-card" key={slug}>
                <Icon className="info-icon" aria-hidden="true" />
                <h3>{name}</h3>
                <p>{description}</p>
                {href && <Link href={href}>Scheduling for {name}</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Other_industries />

      <SearchAndBook
        title="Are you a home inspector?"
        pera="Set your zones, share your booking link, and keep every workday in one area."
        bg="/carpentry.webp"
      />
      <Footer />
    </>
  );
};

export default page;
