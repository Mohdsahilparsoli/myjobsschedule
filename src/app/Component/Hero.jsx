import React from "react";
import "../assets/css/hero-section.css";
import Image from "next/image";
import CtaButton from "./CtaButton";
import HeroVisual from "./HeroVisual";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="main-title">
          <h1 className="fs-90">A Smarter Schedule for Home Inspectors</h1>
          <h2 className="fs-25">Work Smarter. Inspect More. Drive Less.</h2>
          <p>
            My Job Schedule saves you at least 30 minutes of scheduling
            back-and-forth per appointment—and locks your day into one area to
            cut out hours of traffic every week. Spend less time on the phone
            and behind the wheel, fit more inspections into your day, and keep
            your schedule calm and predictable.
          </p>

          <div className="ain-btns">
            <CtaButton />
          </div>

          <small>Unlimited appointments included • Set up in minutes</small>
        </div>

        <div className="main-vector">
          <div className="vector-img">
            <Image src="/vectorcrat.svg" alt="" width={185} height={185} />
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
