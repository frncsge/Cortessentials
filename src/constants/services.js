import { BOOKING_URL, MESSENGER_URL } from "./links.js";

export const services = [
  {
    id: "haircut",
    label: "Haircut",
    caption: "From fades to curtains, options are near endless.",
    price: "Php 100.00",
    href: BOOKING_URL,
  },
  {
    id: "fadeDesign",
    label: "Fade Design",
    caption: "Crisp designs carefully trimmed to your liking.",
    price: "Free",
    href: BOOKING_URL,
  },
  {
    id: "eyebrowTrim",
    label: "Eyebrow trim",
    caption: "Just as important as the haircut, making you look extra fresh.",
    price: "Free",
    href: BOOKING_URL,
  },
  {
    id: "homeService",
    label: "Home service",
    caption:
      "Full haircut and grooming service brought right to your doorstep.",
    price: "Php 200.00",
    href: MESSENGER_URL,
  },
];
