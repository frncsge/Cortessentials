import { navLinks } from "../constants/navLinks.js";

function Footer() {
  return (
    <section className="px-page py-section flex flex-col items-center gap-6">
      <span className="text-subheading font-display">CORTEssentials</span>
      <ul className="flex gap-8 items-center">
        {navLinks.map((link) => (
          <li className="hover:underline" key={link.id}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <hr className="w-full"/>
      <span className="text-muted">2026 CORTEssentials. All rights reserved.</span>
    </section>
  );
}

export default Footer;
