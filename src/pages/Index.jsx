import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Services from "../components/Services.jsx";
import Location from "../components/Location.jsx";
import Recents from "../components/Recents.jsx";
import Cta from "../components/Cta.jsx";
import Footer from "../components/Footer.jsx";

function Index() {
  return (
    <>
      <Navbar />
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
