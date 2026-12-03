import { BOOKING_URL, MESSENGER_URL } from "./links";
import haircutImg from "../assets/haircut-service.jpg";
import fadeDesignImg from "../assets/fade-design-service.jpg";
import eyebrowTrimImg from "../assets/eyebrow-trim-service.jpg";
import mustacheImg from "../assets/mustache-service.jpg";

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
    label: "CORTE (Haircut)",
    caption: "Elementary students and senior citizens will get ₱29 off.",
    price: "₱129.00",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: fadeDesignImg,
    id: "fadeDesign",
    label: "Fade Designs",
    caption: "Crisp designs carefully trimmed to your liking.",
    price: "₱25.00",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: eyebrowTrimImg,
    id: "eyebrowTrim",
    label: "Eyebrow Trim",
    caption: "Just as important as the haircut, making you look extra fresh.",
    price: "₱19.00",
    href: BOOKING_URL,
    btnLabel: "Get started",
  },
  {
    img: mustacheImg,
    id: "mustache",
    label: "Mustache (Shave or Shape)",
    caption:
      "Full haircut and grooming service brought right to your doorstep.",
    price: "₱19.00",
    href: MESSENGER_URL,
    btnLabel: "Get started",
  },
];
