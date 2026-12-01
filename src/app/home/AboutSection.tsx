import Section from "../components/Section";

const AboutSection = () => {
  return (
    <Section id="about" title="About">
      <div className="max-w-xl space-y-5 text-lg leading-relaxed text-muted">
        <p>
          I work across the interface, the API and the database. Before going
          independent in 2024 I led frontend work at A2SV and trained more than
          60 students in web development and algorithms. I hold an MS in
          Computer Engineering and a BS in Electrical and Computer Engineering
          from Addis Ababa Science and Technology University.
        </p>
        <p>
          Along the way: a 3.83/4.0 GPA and the AASTU Presidential Award, the
          $4,000 MVP Prize at an A2SV hackathon, and Best Mentor at the A2SV
          Generative AI Hackathon.
        </p>
      </div>
    </Section>
  );
};

export default AboutSection;
