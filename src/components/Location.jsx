import SectionHeading from "./SectionHeading.jsx";

function Location() {
  return (
    <section id="location" className="scroll-mt-16">
      <SectionHeading
        title={"Shop Location"}
        caption={
          "Swing by the spot and let's get you cleaned up. Just check the hours available, pick a time, and I'll see you there."
        }
      />

      <div className="px-page">
        <div className="w-full h-96 border overflow-hidden">
          <iframe
            src="https://maps.google.com/maps?q=9.806679,124.163652&t=h&z=19&output=embed"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="CORTEssentials Shop Location"
          />
        </div>
      </div>
    </section>
  );
}

export default Location;
