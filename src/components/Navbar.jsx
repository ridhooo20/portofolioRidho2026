import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`navbar ${visible ? "navbar-visible" : ""} ${menuOpen ? "menu-open" : ""}`}
    >
      <a href="#home" className="navbar-logo" onClick={closeMenu}>
        Ridho<span>.</span>
      </a>

      {/* DESKTOP MENU */}
      <div className="navbar-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="mailto:ridhosnpmb@gmail.com" className="navbar-contact">
        LET'S TALK
        <ArrowUpRight size={16} />
      </a>

      {/* MOBILE HAMBURGER */}
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {/* MOBILE MENU */}
      <div
        className={`navbar-mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
      >
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>
        <a href="#certificates" onClick={closeMenu}>
          Certificates
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        <a
          href="mailto:ridhosnpmb@gmail.com"
          className="mobile-contact"
          onClick={closeMenu}
        >
          LET'S TALK <ArrowUpRight size={16} />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
