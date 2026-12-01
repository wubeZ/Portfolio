import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Social } from "./types";

export const BOOKING_URL = "https://calendly.com/wube_z/discovery-call";

export const RESUME_URL =
  "https://drive.google.com/file/d/18cS7JgXS9-RLsurExSxZty2R3SkxKDne/view?usp=sharing";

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

export const telegram: Social = {
  title: "Telegram",
  link: "https://t.me/wube_z",
  icon: <FaTelegram />,
};
