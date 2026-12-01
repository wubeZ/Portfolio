import Section from "../components/Section";

const AboutSection = () => {
  return (
    <Section id="about" title="About">
      <div className="max-w-[60ch] space-y-6 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
        <p>
          I&apos;m a full-stack engineer. I take a product from the interface to
          the API and the database, usually with SvelteKit or Next.js on the
          front and FastAPI, Django or Node.js behind it.
        </p>
        <p>
          Since 2024 I&apos;ve worked remotely with teams in Latvia, Dubai and
          elsewhere, and on Upwork, where I&apos;m Top Rated Plus. Before that I
          led frontend work at A2SV and trained more than 60 students in web
          development and algorithms.
        </p>
      </div>
    </Section>
  );
};

export default AboutSection;
