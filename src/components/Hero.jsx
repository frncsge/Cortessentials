import heroImage from "../assets/hero-image.jpg";
import { BOOKING_URL } from "../constants/links.js";

function Hero() {
  return (
    <section className="h-[calc(100svh-4rem)] grid grid-cols-1 md:grid-cols-2 grid-rows-[auto_1fr] md:grid-rows-1">
      <div className="flex flex-col items-start justify-center gap-3 px-page py-section">
        <h1 className="font-bold text-display leading-[1.1] font-display">
          Clean cuts. <br />
          Easy booking.
        </h1>

        <p>Check our services, see the prices, and reserve your spot online.</p>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-dark text-light px-4 py-2"
        >
          Book now
        </a>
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
