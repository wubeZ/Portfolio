import {
  BOOKING_URL,
  email,
  github,
  linkedin,
  RESUME_URL,
  upwork,
} from "@/lib/socials";
import Section from "../components/Section";
import SocialLinks from "../components/SocialLinks";

const EMAIL_ADDRESS = email.link.replace("mailto:", "");

const ContactSection = () => {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg leading-relaxed text-muted">
        Building a product, or need help with one? Book a 30-minute call and
        we&apos;ll go over what you&apos;re building, where it&apos;s stuck and
        whether I&apos;m a good fit. Or email me the brief.
      </p>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        I&apos;m taking on new work, 30+ hours a week, and can usually start
        within a week. I&apos;m open to contract-to-hire. I&apos;m in Addis
        Ababa (UTC+3), which overlaps with the European workday, and usually
        reply within a few hours.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-6">
        <div className="flex gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-ink px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink/85"
          >
            Book a call
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"
          >
            Resume
          </a>
        </div>
        <a
          href={email.link}
          className="hit-area text-lg font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
        >
          {EMAIL_ADDRESS}
        </a>
        <SocialLinks socials={[linkedin, github, upwork]} />
      </div>
    </Section>
  );
};

export default ContactSection;
