import ServicesCard from "./ServicesCard.jsx";
import haircutImg from "../assets/haircut-service.png";
import { services } from "../constants/services.js";
import SectionHeading from "./SectionHeading.jsx";

function Services() {
  return (
    <section id="services" className="scroll-mt-16">
      <SectionHeading
        title={"Services Offered"}
        caption={
          "Straightforward pricing with no surprises. Choose a service to get started."
        }
      />
      <div className="px-page grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-page">
        {services.map((service) => (
          <ServicesCard
            key={service.id}
            img={service.img}
            label={service.label}
            caption={service.caption}
            price={service.price}
            href={service.href}
            btnLabel={service.btnLabel}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
