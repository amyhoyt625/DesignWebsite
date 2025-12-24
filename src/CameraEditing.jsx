import { Link } from "react-router-dom";
import "./CameraEditing.css";
import MobileNav from "./MobileNav";

export default function Home() {
  return (
    <>
      {/* SECTION ONE */}
      <div className="camera-container">
      <MobileNav logoColor="white" />

        <div className="camera-content">
          <h1>Camera and Editing</h1>
          {/* CENTERED VIDEO */}
          
    <div className="video-container">
      <h3>Videography</h3>
      <iframe
        width="650"
        height="350"
        style={{ borderColor: "#006400" }}
        src="https://www.youtube.com/embed/Awv6bC1Oggw?si=ZA55ou-5hetfkkNt"
        title="paris vlog!!!"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
        </div>
      </div>

      {/* SECTION TWO */}
<div className="section-two-camera">
  <h3>Photography</h3>

    {/* PHOTOGRAPHY GRID */}
    <div className="photo-grid">
  {Array.from({ length: 16 }).map((_, i) => (
    <div key={i} className="photo-item">
      <img 
        src={`/pics/photo${i + 1}.jpg`} 
        alt={`Photo ${i + 1}`} 
      />
    </div>
  ))}
</div>


  {/* LOGO AT BOTTOM OF SECTION 2 */}
  <h2 className="logo1">
    {"HOYT DESIGNS".split("").map((char, i) => (
      <span key={i}>{char}</span>
    ))}
  </h2>
</div>

    </>
  );
}
