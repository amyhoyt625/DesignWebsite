import { Link } from "react-router-dom";
import "./WebMobileDesigns.css";
import leftColumnProjects from "./leftColumnProjects";
import rightColumnProjects from "./rightColumnProjects";
import MobileNav from "./MobileNav";

export default function WebMobileDesigns() {
  // Render left column with web, [mobile, mobile], web pattern
  const renderLeftColumn = () => {
    const items = [];
    let i = 0;
    
    while (i < leftColumnProjects.length) {
      const current = leftColumnProjects[i];
      
      if (current.type === 'web') {
        // Add single web project
        items.push(
          <Link
            to={`/web-mobile-designs/${current.id}`}
            key={current.id}
            className="grid-item web-item"
          >
            <img src={current.coverImage} alt={current.title} />
          </Link>
        );
        i++;
      } else if (current.type === 'mobile') {
        // Add pair of mobile projects
        const next = leftColumnProjects[i + 1];
        items.push(
          <div key={`mobile-pair-${i}`} className="mobile-pair">
            <Link
              to={`/web-mobile-designs/${current.id}`}
              className="grid-item mobile-item"
            >
              <img src={current.coverImage} alt={current.title} />
            </Link>
            {next && next.type === 'mobile' && (
              <Link
                to={`/web-mobile-designs/${next.id}`}
                className="grid-item mobile-item"
              >
                <img src={next.coverImage} alt={next.title} />
              </Link>
            )}
          </div>
        );
        i += next && next.type === 'mobile' ? 2 : 1;
      }
    }
    
    return items;
  };

  return (
    <div className="mobile-container">
      <MobileNav logoColor="white" />

      <div className="mobile-content">
        <h1>Website, Mobile, and Game Projects</h1>

        <div className="custom-grid">
          {/* Column 1 - Left column with pattern */}
          <div className="grid-column column-1">
            {renderLeftColumn()}
          </div>
          
          {/* Column 2 - Stacked web projects */}
          <div className="grid-column column-2">
            {rightColumnProjects.webStack.map((proj) => (
              <Link
                to={`/web-mobile-designs/${proj.id}`}
                key={proj.id}
                className="grid-item web-item-vertical"
              >
                <img src={proj.coverImage} alt={proj.title} />
              </Link>
            ))}
          </div>
          
          {/* Column 3 - Stacked mobile projects */}
          <div className="grid-column column-3">
            {rightColumnProjects.mobileStack.map((proj) => (
              <Link
                to={`/web-mobile-designs/${proj.id}`}
                key={proj.id}
                className="grid-item mobile-item-vertical"
              >
                <img src={proj.coverImage} alt={proj.title} />
              </Link>
            ))}
          </div>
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