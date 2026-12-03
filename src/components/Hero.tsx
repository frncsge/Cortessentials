import heroImage from "../assets/hero-image.jpg";
import { BOOKING_URL } from "../constants/links";
import { easeOut, motion } from "motion/react";

function Hero() {
  return (
    <section className="h-[calc(100svh-4rem)] grid grid-cols-1 md:grid-cols-2 grid-rows-[auto_1fr] md:grid-rows-1">
      <div className="flex flex-col items-start justify-center gap-3 px-page py-section">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="font-bold text-display leading-[1.1] font-display"
        >
          Clean cuts. <br />
          Easy booking.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          Check my offered services, see the prices, and reserve your spot online.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-dark text-light px-4 py-2"
        >
          Book now
        </motion.a>
      </div>
      <div className="w-full min-h-0 overflow-hidden">
        <img
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
          src={heroImage}
          alt="Barber giving a clean haircut"
        />
      </div>
    </section>
  );
}

export default Hero;
