import { Link } from "react-router-dom";
import "./Contact.css";
import MobileNav from "./MobileNav";

export default function Contact() {
  return (
    <div className="contact-container">
<MobileNav logoColor="white" />

     <div className="contact-content">
  <h1>Contact Me</h1>
  

      <h3>Email</h3>
      <p>
        <a href="mailto:amylenahoyt@gmail.com">amylenahoyt@gmail.com</a>
      </p>
      <p>
        <a href="mailto:hoyt.a@northeastern.edu">hoyt.a@northeastern.edu</a>
      </p>

      <h3>Social Media</h3>
      <p>
        <a href="https://www.linkedin.com/in/amy-lena-hoyt/" target="_blank" rel="noopener noreferrer">
          My LinkedIn
        </a>
      </p>

      <h3>Phone</h3>
      <p>
        <a href="tel:+18456813356">(845) 681-3356</a>
      </p>

</div>

      <h2 className="logo1">
        {"HOYT DESIGNS".split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </h2>
    </div>
  );
}
