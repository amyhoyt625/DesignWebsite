import { Link } from "react-router-dom";
import projects from "./projects";
import { links } from "./profile";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import "./Home.css";

const NAME = "Amy Hoyt";

const pillars = [
  {
    label: "Build",
    text: "Software in React, TypeScript, Java and Python, plus SharePoint and Power Platform tooling.",
  },
  {
    label: "Product",
    text: "Turning user needs into scoped, shippable work, grounded in Human-Centered Computing.",
  },
  {
    label: "Design",
    text: "Figma prototypes, brand systems and interfaces that are clear and consistent.",
  },
];

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />

        <div className="container hero-inner">
          <p className="eyebrow hero-in" style={{ "--d": "0ms" }}>
            Software developer <span className="hero-arrow">→</span> Associate Product Manager
          </p>

          <h1 className="hero-title" aria-label={NAME}>
            {NAME.split("").map((char, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="hero-char"
                style={{ "--d": `${120 + i * 45}ms` }}
              >
                {char === " " ? " " : char}
              </span>
            ))}
          </h1>

          <p className="hero-sub hero-in" style={{ "--d": "520ms" }}>
            I build software and shape products with a human-centered lens, from
            code and prototypes to the decisions behind them.
          </p>

          <div className="hero-cta hero-in" style={{ "--d": "640ms" }}>
            <Link to="/work" className="btn btn-primary">
              View work <span className="arrow">→</span>
            </Link>
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Resume <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">01 — Selected work</p>
              <h2 className="section-title">Things I’ve built</h2>
            </Reveal>
            <Link to="/work" className="text-link">
              All work <span className="arrow">→</span>
            </Link>
          </div>

          <div className="card-grid">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="section home-about">
        <div className="container home-about-grid">
          <Reveal>
            <p className="eyebrow">02 — About</p>
            <h2 className="section-title">Engineer first. Now building as a PM.</h2>
            <Link to="/about" className="btn btn-ghost home-about-btn">
              More about me <span className="arrow">→</span>
            </Link>
          </Reveal>

          <ul className="pillars">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.label} delay={i * 100} className="pillar">
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.label}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
