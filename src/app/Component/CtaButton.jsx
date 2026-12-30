import React from "react";
import Link from "next/link";
import { CTA_LABEL, SIGNUP_URL } from "../config/site";

// The one primary button used across the site.
const CtaButton = () => (
  <Link href={SIGNUP_URL} className="c-btn" target="_blank">
    {CTA_LABEL}
  </Link>
);

export default CtaButton;
