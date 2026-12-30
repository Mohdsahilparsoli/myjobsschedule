"use client"; // make it a client component
import "../assets/css/pricing.css";
import Price_tab from "./Price_tab";
import Link from "next/link";
import { useEffect, useState } from "react";

const Pricing = () => {
  const [result, setResult] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/plans", {
          cache: "no-store", // ensure fresh data
        });
        if (!res.ok) throw new Error(`Plans request failed: ${res.status}`);
        const data = await res.json();
        setResult(data);
        setStatus(data.length > 0 ? "ready" : "unavailable");
      } catch (error) {
        console.error("Error fetching pricing data:", error);
        setStatus("unavailable");
      }
    };

    fetchData();
  }, []);

  return (
    <section className="pricng">
      <div className="container">
        <div className="main-title-pricing">
          <h2 className="fs-40">
            <span>
              <img src="bg-blue.png" alt="" />
            </span>
            Two Ways to Pay Choose What Fits Your Business
          </h2>
          <p>
            We offer flexible payment options so you can run your business
            your way. Pick the method that works best for your needs and enjoy
            smooth, hassle-free transactions
          </p>
        </div>

        {/* Client-side data rendering */}
        {status === "loading" && (
          <p className="text-center" role="status">Loading plans...</p>
        )}
        {status === "unavailable" && (
          <p className="text-center" role="alert">
            We could not load our plans right now. Please try again shortly or{" "}
            <Link href="/contact-us">contact us</Link> for pricing.
          </p>
        )}
        {status === "ready" && <Price_tab result={result} />}
      </div>
    </section>
  );
};

export default Pricing;
