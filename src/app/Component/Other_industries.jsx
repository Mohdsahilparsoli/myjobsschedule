import React from "react";
import "../assets/css/sections.css";
import Link from "next/link";

const Other_industries = () => (
  <section className="site-section">
    <div className="container">
      <div className="industry-callout">
        <div>
          <h2 className="fs-40">In Another Mobile Service Industry?</h2>
          <p>
            While My Job Schedule is currently tailored for home inspectors, our
            &ldquo;One Area Per Day&rdquo; scheduling can be easily adapted with
            minor adjustments for plumbers, landscapers, cable installers, HVAC
            techs, and any other field service that travels across town.
          </p>
        </div>
        <Link href="/contact-us" className="c-btn">
          Contact Us to Learn More
        </Link>
      </div>
    </div>
  </section>
);

export default Other_industries;
