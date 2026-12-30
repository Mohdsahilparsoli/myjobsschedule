import React from "react";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Review from "../Component/Review";
import Privacy from "../Component/Privacy";
import "../assets/css/privacy-policy.css"
export const metadata = {
  title: "Privacy Policy | My Job Schedule",
  description:
    "Read how My Job Schedule collects, uses, and protects your information when you use our scheduling platform for home inspectors.",
  alternates: { canonical: "/privacy-policy" },
};

const page = () => {
  return (
    <>
      <Header />
      <Privacy />
      <Review />
      <Footer />
    </>
  );
};

export default page;
