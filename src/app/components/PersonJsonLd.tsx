import { github, linkedin, upwork } from "@/lib/socials";
import { SITE_URL } from "@/lib/site";
import { STACK_LAYERS } from "@/lib/stack";

// Structured data about me for search engines, so a search for my name can
// show my role, location and profiles. See https://schema.org/Person.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Wubshet Zeleke",
  url: SITE_URL,
  jobTitle: "Full-stack engineer",
  description:
    "Full-stack engineer for SaaS founders and growing businesses, working with SvelteKit, TypeScript and PostgreSQL.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Addis Ababa Science and Technology University",
  },
  knowsAbout: STACK_LAYERS.flatMap((layer) => layer.items),
  sameAs: [linkedin.link, github.link, upwork.link],
};

export default function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can't close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
