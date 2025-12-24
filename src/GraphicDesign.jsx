import { Link } from "react-router-dom";
import "./GraphicDesign.css";
import MobileNav from "./MobileNav";

export default function Code() {
  return (
    <div className="graphic-container">

<MobileNav logoColor="#161616" linkColor="#161616" />

      <div className="graphic-content">
        <h1>Graphic Design and Illustrations </h1>
        <h3> new updates coming soon</h3>
      </div>

      <h2 className="logo2">
        {"HOYT DESIGNS".split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </h2>
    </div>
  );
}
