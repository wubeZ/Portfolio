import { BOOKING_URL, email, linkedin, upwork } from "@/lib/socials";
import Section from "../components/Section";
import SocialLinks from "../components/SocialLinks";

const EMAIL_ADDRESS = email.link.replace("mailto:", "");

const ContactSection = () => {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[44ch] text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
        Building something with SvelteKit, FastAPI or Django? Book a short call,
        or email me the brief. I&apos;m in Addis Ababa (UTC+3) and usually reply
        within a few hours.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-accent px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink"
        >
          Book a call
        </a>
        <a
          href={email.link}
          className="text-lg font-semibold text-accent underline-offset-4 hover:underline"
        >
          {EMAIL_ADDRESS}
        </a>
        <SocialLinks socials={[linkedin, upwork]} />
      </div>
    </Section>
  );
};

export default ContactSection;
