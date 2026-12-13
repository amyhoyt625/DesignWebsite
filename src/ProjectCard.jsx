import { Link } from "react-router-dom";
import { projectPath } from "./projects";
import "./ProjectCard.css";

export default function ProjectCard({ project, index }) {
  return (
    <Link to={projectPath(project)} className={`card card--${project.type}`}>
      <div className="card-media">
        {project.coverImage ? (
          <img src={project.coverImage} alt="" loading="lazy" />
        ) : (
          <div className="card-placeholder" aria-hidden="true">
            <span>{project.title}</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
          <span className="eyebrow">{project.categories.join(" / ")}</span>
        </div>
        <h3 className="card-title">
          {project.title} <span className="card-arrow" aria-hidden="true">↗</span>
        </h3>
        <p className="card-summary">{project.summary}</p>
        <ul className="chip-list card-stack">
          {project.stack.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
