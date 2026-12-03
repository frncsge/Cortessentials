import { navLinks } from "../constants/navLinks";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";

type Prop = {
  isAdmin: boolean;
};

function Navbar({ isAdmin }: Prop) {
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  return (
    <nav className="bg-white sticky top-0 z-50 h-16 flex justify-between items-center border-b px-page">
      <span className="font-bold text-subheading font-display">
        <a href="#">CORTEssentials</a>
      </span>
      {!isAdmin && (
        <>
          <ul className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <li className="hover:underline" key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden p-3 -mr-3"
            aria-label="Open menu"
            onClick={() => setOpenMenu(true)}
          >
            <GiHamburgerMenu size={20} />
          </button>

          {openMenu && (
            <div
              className="fixed inset-0 bg-black/40 md:hidden"
              onClick={() => setOpenMenu(false)}
            />
          )}

          <aside
            className={`fixed inset-y-0 right-0 w-64 bg-light border-l px-6 py-2 flex flex-col gap-8 md:hidden transition-transform duration-300 ${openMenu ? "translate-x-0" : "translate-x-full"}`}
          >
            <button
              className="self-end p-3 -mr-3"
              aria-label="Close menu"
              onClick={() => setOpenMenu(false)}
            >
              <IoClose size={24} />
            </button>

            <ul className="flex flex-col text-subheading">
              {navLinks.map((link) => (
                <li className="hover:underline" key={link.id}>
                  <a
                    className="block py-3 px-6 -mx-6"
                    href={link.href}
                    onClick={() => setOpenMenu(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </>
      )}
    </nav>
  );
}

export default Navbar;
