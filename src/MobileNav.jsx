import { Link } from "react-router-dom";
import { useState } from "react";
import "./MobileNav.css";

export default function MobileNav({ logoColor = "white", linkColor = "#f5f4f2" }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <h2 className="logo" style={{ color: logoColor }}>
        <Link to="/" style={{ textDecoration: "none", color: logoColor }}>
          HOYT DESIGNS
        </Link>
      </h2>

      {/* Navigation Links - Desktop */}
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li>
          <Link 
            to="/web-mobile-designs" 
            onClick={closeMenu}
            style={{ color: linkColor }}
            onMouseEnter={(e) => e.target.style.color = '#9C9471'}
            onMouseLeave={(e) => e.target.style.color = linkColor}
          >
            WEB/MOBILE WORKS
          </Link>
        </li>
        <li>
          <Link 
            to="/camera-editing" 
            onClick={closeMenu}
            style={{ color: linkColor }}
            onMouseEnter={(e) => e.target.style.color = '#9C9471'}
            onMouseLeave={(e) => e.target.style.color = linkColor}
          >
            CAMERA & EDITING
          </Link>
        </li>
        <li>
          <Link 
            to="/graphic-design" 
            onClick={closeMenu}
            style={{ color: linkColor }}
            onMouseEnter={(e) => e.target.style.color = '#9C9471'}
            onMouseLeave={(e) => e.target.style.color = linkColor}
          >
            GRAPHIC & PRODUCT DESIGN
          </Link>
        </li>
        <li>
          <Link 
            to="/qualifications" 
            onClick={closeMenu}
            style={{ color: linkColor }}
            onMouseEnter={(e) => e.target.style.color = '#9C9471'}
            onMouseLeave={(e) => e.target.style.color = linkColor}
          >
            QUALIFICATIONS
          </Link>
        </li>
        <li>
          <Link 
            to="/contact" 
            onClick={closeMenu}
            style={{ color: linkColor }}
            onMouseEnter={(e) => e.target.style.color = '#9C9471'}
            onMouseLeave={(e) => e.target.style.color = linkColor}
          >
            CONTACT
          </Link>
        </li>
      </ul>

      {/* Hamburger Icon */}
      <button 
        className={`hamburger ${isOpen ? 'active' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle menu"
        style={{ color: logoColor }}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}