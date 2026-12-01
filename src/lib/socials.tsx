import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiUpwork } from "react-icons/si";
import { Social } from "./types";

export const BOOKING_URL = "https://calendly.com/wube_z/discovery-call";

// Served from public/resume.pdf. Replace that file to update the résumé.
export const RESUME_URL = "/resume.pdf";

export const email: Social = {
  title: "Email",
  link: "mailto:wubezeleke@gmail.com",
  icon: <MdEmail />,
};

export const linkedin: Social = {
  title: "LinkedIn",
  link: "https://www.linkedin.com/in/wubshet-zeleke",
  icon: <FaLinkedin />,
};

export const github: Social = {
  title: "GitHub",
  link: "https://www.github.com/wubeZ",
  icon: <FaGithub />,
};

// Reviews and the Top Rated Plus badge link here.
export const upwork: Social = {
  title: "Upwork",
  link: "https://www.upwork.com/freelancers/~017da4605dc8379a87",
  icon: <SiUpwork />,
};
