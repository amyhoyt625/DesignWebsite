import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { links } from "./profile";
import "./Nav.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  const goToContact = () => {
    close();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo nav-glass" aria-label="Amy Hoyt — home" onClick={close}>
          AH
        </Link>

        <nav className="nav-menu nav-glass" aria-label="Primary">
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <ul id="nav-links" className="nav-links">
            <li>
              <NavLink to="/work" onClick={close}>Work</NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={close}>About</NavLink>
            </li>
            <li>
              <a href={links.resume} target="_blank" rel="noopener noreferrer" onClick={close}>
                Resume <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <button type="button" onClick={goToContact}>Contact</button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
