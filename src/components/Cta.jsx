import ctaImg from "../assets/cta-img.jpg";
import { BOOKING_URL } from "../constants/links.js";

function Cta() {
  return (
    <section className="pt-section md:px-page">
      <div className="relative w-full h-75 overflow-hidden flex items-center justify-center">
        <img
          src={ctaImg}
          alt="Haircutting tools"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-light text-center flex flex-col items-center">
          <h2 className="text-heading font-display">Ready for a fresh cut?</h2>
          <p>Reserve your slot online in seconds.</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-light text-dark px-4 py-2 font-medium mt-4"
          >
            Book now
          </a>
        </div>
      </div>
    </section>
  );
}

export default Cta;
