import { links } from "./profile";
import "./Footer.css";

const contactLinks = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "Resume", href: links.resume },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <p className="eyebrow footer-eyebrow">Contact</p>
        <h2 className="footer-title">
          Let’s build something <span>useful.</span>
        </h2>

        <a className="footer-email" href={`mailto:${links.email}`}>
          {links.email} <span className="arrow" aria-hidden="true">→</span>
        </a>

        <ul className="footer-links">
          {contactLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Amy Hoyt</span>
          <span>Built with React + Vite</span>
        </div>
      </div>
    </footer>
  );
}
