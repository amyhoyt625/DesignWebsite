import { useParams, Link } from "react-router-dom";
import leftColumnProjects from "./leftColumnProjects";
import rightColumnProjects from "./rightColumnProjects";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { id } = useParams();
  
  const allProjects = [
    ...leftColumnProjects,
    ...rightColumnProjects.webStack,
    ...rightColumnProjects.mobileStack
  ];
  
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div className="detail-container">
      <div className="detail-content">
        <Link to="/web-mobile-designs" className="back-link">← Back to Projects</Link>
        
        <h1>{project.title}</h1>

        <p className="project-description">{project.description}</p>
        
        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="project-link"
          >
            Visit Project →
          </a>
        )}
        
        <img 
          src={project.detailImage} 
          alt={project.title} 
          className="detail-image"
        />
      </div>

      <h2 className="logo1">
        {"HOYT DESIGNS".split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </h2>
    </div>
  );
}