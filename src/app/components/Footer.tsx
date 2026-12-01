import { email } from "@/lib/socials";
import CopyEmail from "./CopyEmail";
import LocalTime from "./LocalTime";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col-reverse gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Wubshet Zeleke</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <LocalTime />
          <CopyEmail address={email.link.replace("mailto:", "")} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
