import { Link } from "react-router-dom";
import "./Qualifications.css";
import MobileNav from "./MobileNav";

export default function Mobile() {
  return (
    <div className="qualifications-container">
      <MobileNav logoColor="white" />

      <div className="qualifications-content">
        <h1 style={{ textAlign: "center"}} >Qualifications</h1>

        <h3 style={{ textAlign: "center" }}>Coding Languages</h3>
      </div>

      <div className="marquee">
  <div className="marquee-content">
    {Array(4).fill(
      "Java  JavaScript  Python  HTML  CSS  SCSS PowerFx  C++  C  ACL2/Lisp  Racket  "
    ).map((text, index) => (
      <span key={index}>{text}</span>
    ))}
  </div>
</div>



{/* Box Container */}
<div className="info-boxes">
        <div className="info-box">
          <h4>Skills</h4>
          <p >Design and Editing Software: Figma, Cap Cut</p>
            <p>Frameworks: React.js, Node.js</p>
        </div>

        <div className="info-box">
        <h4>
  <a href="https://github.com/amyhoyt625" target="_blank" rel="noopener noreferrer">
    GitHub
  </a>
</h4>
          <p>Has different code projects and work samples also many of which are documented on the web/mobile works page</p>
        </div>
      </div>

      <div className="work-info">
  <h2>Work Experiences</h2>
  
  <div className="job">
    <div className="job-header">
      <h3>Khoury College, Northeastern University</h3>
      <span className="location">Boston, MA</span>
      <span className="date">Dec. 2025 – Present</span>
    </div>
    <h4>Teaching Assistant</h4>
    <ul>
      <li>Support course instruction through grading, administrative tasks, and holding office hours, providing academic assistance to students across labs, practicums, and recitations.</li>
      <li>Assist instructors during class and lab sessions by offering feedback on assignments and rubrics, contributing instructional ideas, and leading supervised recitation or practicum sessions when required.</li>
    </ul>
  </div>

  <div className="job">
    <div className="job-header">
      <h3>Commonwealth Financial Network</h3>
      <span className="location">Waltham, MA</span>
      <span className="date">Jul. 2025 – Jan. 2026</span>
    </div>
    <h4>Advisor Digital Solutions Co-op</h4>
    <ul>
      <li>Managed advisor-facing website pages via OpenText CMS and Figma, ensuring consistent branding</li>
      <li>Improved UI/UX across digital platforms, increasing advisor engagement and platform adoption</li>
      <li>Developed Power Automate flows to automate business processes and Microsoft Power Apps to manage internal forms and delegation systems within the Platform Adoption and Cloud Engineering teams</li>
    </ul>
  </div>

  <div className="job">
    <div className="job-header">
      <h3>Marino Recreation Center</h3>
      <span className="location">Boston, MA</span>
      <span className="date">Jan. 2024 – Present</span>
    </div>
    <h4>Facility Assistant</h4>
    <ul>
      <li>Manage check-ins to the facility and provide excellent customer service to ensure patron satisfaction</li>
      <li>Distribute and organize locks and equipment, ensuring efficient inventory management</li>
    </ul>
  </div>

  <div className="job">
    <div className="job-header">
      <h3>Total Tennis</h3>
      <span className="location">Saugerties, NY</span>
      <span className="date">Jun. 2020 – Aug. 2024</span>
    </div>
    <h4>Tennis instructor and Assistant Manager of kids camp</h4>
    <ul>
      <li>Organized and led instructional groups, teaching beginner and intermediate tennis players of all ages</li>
      <li>Supervised and coordinated camp activities with a focus on skill development, teamwork, and sportsmanship</li>
      <li>Trained and supported junior instructors, improving lesson quality and consistency across programs </li>
    </ul>
  </div>

  <div className="job">
    <div className="job-header">
      <h3>Maze Group (E-commerce Company)</h3>
      <span className="location">New York City, NY</span>
      <span className="date">Jul. 2022 – Aug. 2022</span>
    </div>
    <h4>Intern</h4>
    <ul>
      <li>Shadowed professionals in roles such as data analysis, project management, and solution engineering as well as gaining knowledge about the legal processes and mergers</li>
      <li>Created and tested digital ads using performance metrics and analytics to improve ROI across campaigns
      </li>
    </ul>
  </div>
</div>


      <h2 className="logo1">
        {"HOYT DESIGNS".split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </h2>
    </div>
  );
}
