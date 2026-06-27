import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../../data/personal";
import { useScrollSpy } from "../../hooks/useScrollSpy";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = navLinks.map((link) => link.id);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`navbar-custom ${scrolled ? "scrolled" : ""}`}
        role="navigation"
      >
        <div className="container-custom navbar-inner">
          <a href="#home" className="navbar-brand-custom">
            Muhammad<span> Afzaal</span>
          </a>

          <ul className="navbar-nav-custom navbar-nav-desktop">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link-custom ${activeSection === link.id ? "active" : ""}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a href="#contact" className="btn-hire-me">
              Hire Me
            </a>
            <button
              type="button"
              className="navbar-toggler-custom"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className={`nav-link-custom ${activeSection === link.id ? "active" : ""}`}
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Navbar;
