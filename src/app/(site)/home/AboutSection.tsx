import Section from "../components/Section";

const AboutSection = () => {
  return (
    <Section id="about" title="About">
      <div className="max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
        <p>
          I work across the interface, the API and the database. Before going
          independent in 2024 I led frontend work at A2SV and trained more than
          60 students in web development and algorithms. I hold an MS in
          Computer Engineering and a BS in Electrical and Computer Engineering
          from Addis Ababa Science and Technology University.
        </p>
      </div>
    </Section>
  );
};

export default AboutSection;
