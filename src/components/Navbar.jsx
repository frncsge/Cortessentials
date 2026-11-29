import { navLinks } from "../constants/navLinks.js";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
  return (
    <nav className="bg-white sticky top-0 z-50 h-16 flex justify-between items-center border-b px-page">
      <span className="font-bold text-subheading font-display">
        <a href="#">CORTEssentials</a>
      </span>
      <ul className="hidden md:flex gap-8 items-center">
        {navLinks.map((link) => (
          <li className="hover:underline" key={link.id}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <button className="md:hidden" aria-label="Open menu">
        <GiHamburgerMenu size={20} />
      </button>
    </nav>
  );
}

export default Navbar;
