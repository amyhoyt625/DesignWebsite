import "./CameraEditing.css";

export default function CameraEditing() {
  return (
    <>
      {/* SECTION ONE */}
      <div className="camera-container">

        <div className="camera-content">
          <h1>Camera and Editing</h1>
          {/* CENTERED VIDEO */}
          
    <div className="video-container">
      <h3>Videography</h3>
      <p> Filmed on iPhone and edited with Cap Cut</p>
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
  <p> Taken on Sony Cyber-shot DSC-H200 and Panasonic LUMIX DMC-FH20 </p>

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

</div>

    </>
  );
}
