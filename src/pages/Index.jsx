import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Services from "../components/Services.jsx";
import Location from "../components/Location.jsx";
import Recents from "../components/Recents.jsx";

function Index() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Recents />
      <Location />
    </>
  );
}

export default Index;
