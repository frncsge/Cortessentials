import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Location from "../components/Location";
import Recents from "../components/Recents";
import Cta from "../components/Cta";
import Footer from "../components/Footer";

function Index() {
  return (
    <>
      <Navbar isAdmin={false} />
      <Hero />
      <Services />
      <Recents />
      <Location />
      <Cta />
      <Footer />
    </>
  );
}

export default Index;
