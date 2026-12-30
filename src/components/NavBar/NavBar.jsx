import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/ad-logo-with-text.png";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/works", label: "Selected work" },
  { to: "/contact", label: "Contact" },
];

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const getLinkClass = ({ isActive }) => (isActive ? "nav-link-active" : undefined);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="ArchiDesigns home">
          <span className="wordmark-mark"><img src={logo} alt="" /></span>
          <span className="wordmark-copy">ARCHI<span>DESIGNS</span></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={getLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <Link className="header-cta" to="/contact">
          Start a project <span aria-hidden="true">↗</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <nav
        className={`mobile-nav${isMenuOpen ? " mobile-nav-open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        {links.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={getLinkClass}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default NavBar;
