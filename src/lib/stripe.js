// lib/stripe.js
import Stripe from "stripe";

let stripe;

// Created on first use so that the build does not need STRIPE_SECRET_KEY.
export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY not set");
  }
  stripe ??= new Stripe(process.env.STRIPE_SECRET_KEY, {
    timeout: 10000,
    maxNetworkRetries: 1,
  });
  return stripe;
}
