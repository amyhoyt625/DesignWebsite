import { Link, useParams } from "react-router-dom";
import projects, { projectPath } from "./projects";
import Reveal from "./Reveal";
import NotFound from "./NotFound";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);

  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="page detail">
      <div className="container">
        <Link to="/work" className="text-link">← All work</Link>

        <Reveal as="header" className="detail-head">
          <p className="eyebrow">{project.categories.join(" / ")}</p>
          <h1 className="page-title">{project.title}</h1>
          <p className="lede">{project.description}</p>

          <ul className="chip-list detail-stack">
            {project.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>

          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary detail-link">
              {project.linkLabel ?? "View project"} <span className="arrow">↗</span>
            </a>
          )}
        </Reveal>

        <div className={`detail-media detail-media--${project.type}`}>
          {project.images.map((src) => (
            <Reveal key={src}>
              <img src={src} alt={`${project.title} screenshot`} className="detail-image" />
            </Reveal>
          ))}

          {project.figmaEmbed && (
            <Reveal className="figma-embed-wrapper">
              <iframe src={project.figmaEmbed} title={`${project.title} Figma prototype`} allowFullScreen />
            </Reveal>
          )}
        </div>

        <Link to={projectPath(next)} className="detail-next">
          <span className="eyebrow">Next project</span>
          <span className="detail-next-title">
            {next.title} <span className="arrow">→</span>
          </span>
        </Link>
      </div>
    </article>
  );
}
