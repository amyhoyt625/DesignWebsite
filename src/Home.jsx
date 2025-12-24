import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";
import "./Home.css";

export default function Home() {
  return (
    <>
      {/* SECTION ONE */}
      <div className="home-container">
        <MobileNav logoColor="white" />

        <div className="home-content">
          <h1>
            Amy Hoyt is a UI/UX <br />
            Designer and Developer <br />
            and Technology Change <br />
            Consultant
          </h1>
        </div>

        <h2 className="logo1">
          {"HOYT DESIGNS".split("").map((char, i) => (
            <span key={i}>{char}</span>
          ))}
        </h2>
      </div>

      {/* SECTION TWO */}
      <div className="section-two">
        <div className="inner">
          {/* LEFT COLUMN – IMAGES */}
          <div className="left-col">
            <h1>About me</h1>
            <img
              src="/home/headshot.jpg"
              alt="Headshot"
              className="headshot-img"
            />
            <a
              href="/home/Resume.pdf"
              download="Resume.pdf"
              className="download-btn"
            >
              Download Resume
            </a>
          </div>

          {/* RIGHT COLUMN – TEXT */}
          <div className="right-col">
            <p>
              My name is Amy Hoyt and I'm a current third year at the Khoury
              College of Computer Science at Northeastern University pursuing a
              Bachelor of Science in Computer Science with a concentration in
              Human-Centered Computing and minors in Design and Innovation in
              Engineering and Consulting.
            </p>

            <p>
              I'm a UI/UX–focused web and graphic designer and
              full-stack-curious developer who combines creativity, visual
              design, and modern engineering. I specialize in translating ideas
              into intuitive, high-impact digital experiences through clean
              interfaces, cohesive branding, and thoughtful user flows. With a
              background in Human-Centered Computing and professional experience
              improving the UX and performance of large-scale digital platforms,
              I bring a blend of artistic perspective and technical execution to
              every project.
            </p>
          </div>
        </div>

        {/* University Experiences Section - Outside columns */}
        <div className="university-info">
          <h2>University Experiences</h2>

          <p className="intro-paragraph"></p>

          <h3 className="subsection-title">Study Abroad</h3>

          <div className="experience">
            <div className="experience-header">
              <h4>Dialogue of Civilizations in Greece</h4>
              <span className="date">May 2024 - June 2024</span>
            </div>
            <ul>
              <li>Evolution of Scientific Thought and Technology Abroad</li>
              <li>
                Archaeological Sites visited in: Athens, Crete, Santorini,
                Nafplio, Olympia, Delphi, Thessalonikki, and Trikala
              </li>
            </ul>
          </div>

          <div className="experience">
            <div className="experience-header">
              <h4>Dialogue of Civilizations in Australia</h4>
              <span className="date">starting May 2026</span>
            </div>
            <ul>
              <li>Software Development and Innovation in Australia</li>
            </ul>
          </div>

          <h3 className="subsection-title">Clubs and Societies</h3>

          <div className="experience">
            <div className="experience-header">
              <h4>
                Society of Asian Scientists and Engineers – Northeastern chapter
              </h4>
              <span className="date">Jan. 2024 - Present</span>
            </div>

            <div className="sub-role">
              <p className="role">
                <strong>Vice President</strong>{" "}
                <span className="role-date">May 2025 – Present</span>
              </p>
              <ul>
                <li>
                  Oversee internal communication, collaboration, and
                  organizational planning to ensure smooth club operations
                </li>
              </ul>
            </div>

            <div className="sub-role">
              <p className="role">
                <strong>Treasurer</strong>{" "}
                <span className="role-date">May 2024 – May 2025</span>
              </p>
              <ul>
                <li>
                  Manage budgets, coordinate fundraising initiatives, and
                  maintain financial records and spending reports
                </li>
              </ul>
            </div>
          </div>

          <div className="experience">
            <div className="experience-header">
              <h4>NU Entrepreneurship Club</h4>
              <span className="date">Jan. 2025 - Present</span>
            </div>
            <ul>
              <li>Workshop and Networking experience</li>
            </ul>
          </div>

          <div className="experience">
            <div className="experience-header">
              <h4>Oasis – Project Series</h4>
              <span className="date">Sep. 2024 - Dec. 2024</span>
            </div>
            <ul>
              <li>
                Front end developer and designer for a discount app for Boston
                students
              </li>
            </ul>
          </div>

          <div className="experience">
            <div className="experience-header">
              <h4>STEM Out</h4>
              <span className="date">Sept. 2023 - Apr. 2025</span>
            </div>
            <ul>
              <li>
                Member/volunteer creating and teaching STEM based lesson plans
                and activities for elementary students in the local Boston area.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}