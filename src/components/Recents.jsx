import SectionHeading from "./SectionHeading.jsx";
import { recentCuts } from "../constants/recents.js";

function Recents() {
  return (
    <section id="recents" className="scroll-mt-16">
      <SectionHeading
        title={"Recent Cuts"}
        caption={"A few looks from some of my best works."}
      />
      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-page px-page">
        {recentCuts.map((cut) => (
          <div
            key={cut.id}
            className="shrink-0 snap-start w-[75vw] sm:w-72 md:w-80 aspect-[4/5] border overflow-hidden"
          >
            <img
              src={cut.img}
              alt={cut.alt}
              loading="lazy"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Recents;
