import SectionHeading from "./SectionHeading.jsx";

function Location() {
  return (
    <section id="location">
      <SectionHeading
        title={"Shop Location"}
        caption={
          "Swing by the spot and let's get you cleaned up. Just check the hours available, pick a time, and I'll see you there."
        }
      />

      <div className="px-page">
        <div className="w-full h-96 border overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d601.7949792510008!2d124.16420629708645!3d9.806410932857494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sph!4v1795938929444!5m2!1sen!2sph"
            className="w-full h-full border-0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            title="CORTEssential Shop Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Location;
