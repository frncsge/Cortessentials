import ServicesCard from "./ServicesCard.jsx";
import haircutImg from "../assets/haircut-service.png";
import { services } from "../constants/services.js";

function Services() {
  return (
    <section>
      <div className="px-page py-section">
        <h2 className="text-heading font-bold font-display">
          Services Offered
        </h2>
        <p>
          Straightforward pricing with no surprises. Choose a service to get
          started.
        </p>
      </div>
      <div className="px-page grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-page">
        {services.map((service) => (
          <ServicesCard
            key={service.id}
            img={haircutImg}
            label={service.label}
            caption={service.caption}
            price={service.price}
            href={service.href}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
