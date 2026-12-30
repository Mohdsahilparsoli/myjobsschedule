// Site-wide switches and copy that more than one page depends on.

// Turn on ONLY once signup and billing really give new accounts a 14-day trial.
// It changes every primary button and the top promo bar together.
export const FREE_TRIAL_ENABLED = false;

export const CTA_LABEL = FREE_TRIAL_ENABLED
  ? "Start 14-Day Free Trial"
  : "Get Started";

export const SIGNUP_URL = `${process.env.NEXT_PUBLIC_DOMAIN}/organization-login`;

// Calendars the product really syncs with, e.g. ["Google Calendar", "Outlook"].
// While this is empty the Features page says "calendar sync" and names none.
export const CALENDAR_INTEGRATIONS = [];

// The discounted rate applies to ALL seats once a company reaches `from` seats.
// Display only: the amount charged is set in Stripe, so keep the two in step.
export const SEAT_PRICING = [
  { from: 1, size: "1–4 Seats", price: "$19.95", discount: "Standard Early Adopter Rate" },
  { from: 5, size: "5–9 Seats", price: "$17.95", discount: "10% off all seats" },
  { from: 10, size: "10+ Seats", price: "$15.95", discount: "20% off all seats" },
];
