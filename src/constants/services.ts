import { BOOKING_URL, MESSENGER_URL } from "./links";
import haircutImg from "../assets/haircut-service.png";
import fadeDesignImg from "../assets/fade-design-service.png";
import eyebrowTrimImg from "../assets/eyebrow-trim-service.png";
import homeServiceImg from "../assets/home-service.png";

type Service = {
  id: string;
  img: string;
  label: string;
  caption: string;
  price: string;
  href: string;
  btnLabel: string;
};

export const services: Service[] = [
  {
    img: haircutImg,
    id: "haircut",
    label: "Haircut",
    caption: "From fades to curtains, options are near endless.",
    price: "Php 100.00",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: fadeDesignImg,
    id: "fadeDesign",
    label: "Fade Design",
    caption: "Crisp designs carefully trimmed to your liking.",
    price: "Free",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: eyebrowTrimImg,
    id: "eyebrowTrim",
    label: "Eyebrow trim",
    caption: "Just as important as the haircut, making you look extra fresh.",
    price: "Free",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: homeServiceImg,
    id: "homeService",
    label: "Home service",
    caption:
      "Full haircut and grooming service brought right to your doorstep.",
    price: "Php 200.00",
    href: MESSENGER_URL,
    btnLabel: "Send a message",
  },
];
