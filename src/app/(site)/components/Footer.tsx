import { email } from "@/lib/socials";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col-reverse gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Wubshet Zeleke</p>
        <a
          href={email.link}
          className="-my-2 py-2 transition-colors hover:text-ink"
        >
          {email.link.replace("mailto:", "")}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
