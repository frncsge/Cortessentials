import { navLinks } from "../constants/navLinks.js";

function Navbar() {
  return (
    <nav className="bg-white sticky top-0 z-50 h-16 flex justify-between items-center border-b px-page">
      <span className="font-bold text-subheading font-display">
        CORTEssentials
      </span>
      <ul className="flex gap-4">
        {navLinks.map((link) => (
          <li key={link.id}>{link.label}</li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
