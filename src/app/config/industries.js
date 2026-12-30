import {
  FaBug,
  FaFan,
  FaHouseChimney,
  FaLeaf,
  FaNetworkWired,
  FaWrench,
} from "react-icons/fa6";

// One entry per vertical. To launch a dedicated landing page, create
// src/app/industries-served/<slug>/page.jsx and set `href` here: the card on
// the Industries page then links to it.
export const PRIMARY_INDUSTRY = {
  slug: "home-inspectors",
  name: "Home Inspectors",
  icon: FaHouseChimney,
  description:
    "Our launch industry. My Job Schedule is built around the way home inspectors work: long appointments, tight closing deadlines, and properties spread all over town.",
  points: [
    "Your first booking sets your area for the day",
    "Clients and agents book open slots online",
    "Unlimited appointments on every seat",
  ],
  href: null,
};

export const OTHER_INDUSTRIES = [
  {
    slug: "plumbers",
    name: "Plumbers",
    icon: FaWrench,
    description:
      "Group service calls and estimates by neighborhood so the van stays on one side of town.",
    href: null,
  },
  {
    slug: "landscapers",
    name: "Landscapers",
    icon: FaLeaf,
    description:
      "Keep crews and equipment in one area per day instead of trailering across the city.",
    href: null,
  },
  {
    slug: "cable-internet-installers",
    name: "Cable & Internet Installers",
    icon: FaNetworkWired,
    description:
      "Offer customers install windows that already line up with the zone you are working that day.",
    href: null,
  },
  {
    slug: "hvac-technicians",
    name: "HVAC Techs",
    icon: FaFan,
    description:
      "Book maintenance visits close together and spend the busy season on jobs, not in traffic.",
    href: null,
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    icon: FaBug,
    description:
      "Line up recurring treatments street by street with a route that stays local.",
    href: null,
  },
];
