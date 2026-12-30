import React from "react";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Review from "../Component/Review";
import "../assets/css/privacy-policy.css"
import Terms_conditions from "../Component/Terms_conditions";
export const metadata = {
  title: "Terms & Conditions | My Job Schedule",
  description:
    "Read the terms and conditions that apply when you use My Job Schedule, the scheduling platform for home inspectors.",
  alternates: { canonical: "/terms-and-conditions" },
};

const page = () => {
  return (
    <>
      <Header />
     <Terms_conditions/>
      <Review />
      <Footer />
    </>
  );
};

export default page;
