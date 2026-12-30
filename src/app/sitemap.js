import { SITE_URL } from "@/lib/site";

const paths = [
  "",
  "/how-it-works",
  "/features",
  "/benefits",
  "/industries-served",
  "/pricing",
  "/contact-us",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
