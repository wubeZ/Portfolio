import Section from "../components/Section";

const AboutSection = () => {
  return (
    <Section id="about" title="About">
      <div className="max-w-[60ch] space-y-6 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
        <p>
          I&apos;m a full-stack engineer. I take a product from the interface to
          the API and the database, usually with SvelteKit on the front and
          FastAPI or Django behind it, and Next.js or Node.js when a project
          calls for them.
        </p>
        <p>
          Since 2024 I&apos;ve worked independently with founders and teams,
          mostly through Upwork, where I&apos;m Top Rated Plus. Before that I
          led frontend work at A2SV and trained more than 60 students in web
          development and algorithms.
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
