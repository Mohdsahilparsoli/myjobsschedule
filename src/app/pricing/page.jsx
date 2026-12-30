import React from "react";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Iner_banner from "../Component/Iner_banner";
import Pricing from "../Component/Pricing";
export const metadata = {
  title: "Early Adopter Pricing, Locked In For Life | My Job Schedule",
  description:
    "Simple per-seat pricing for home inspectors from $19.95 a month, with volume discounts on all seats, unlimited appointments and full access to every feature.",
  robots: "noindex, nofollow",
};

const page = () => {
  return (
    <>
      <Header />
      <Iner_banner
        text="Early Adopter Pricing — Locked In For Life"
        condition={true}
        sub_text="Less than half a tank of gas a month. Every seat includes unlimited appointments and full access to every feature."
      />
      <Pricing />
      <Footer />
    </>
  );
};

export default page;
