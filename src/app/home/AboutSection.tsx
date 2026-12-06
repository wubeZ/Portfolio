import Section from "../components/Section";

const AboutSection = () => {
  return (
    <Section id="about" title="About">
      <div className="max-w-xl space-y-5 text-lg leading-relaxed text-muted">
        <p>
          I work across the interface, the API and the database, mostly in
          SvelteKit and TypeScript on PostgreSQL, with Node.js or Django on the
          server. I write tests as I build: Playwright for user flows, and
          Vitest or Pytest for the logic.
        </p>
        <p>
          Clients on Upwork most often endorse me as committed to quality,
          reliable and a clear communicator. At A2SV I led frontend work and
          trained more than 60 students in web development and algorithms.
        </p>
        <p>
          I hold an MS in Computer Engineering and a BS in Electrical and
          Computer Engineering from Addis Ababa Science and Technology
          University.
        </p>
      </div>
    </Section>
  );
};

export default AboutSection;
