import { useSearchParams } from "react-router-dom";
import projects from "./projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import "./Work.css";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "engineering", label: "Engineering" },
  { id: "design", label: "Design" },
];

const countFor = (id) =>
  id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length;

export default function Work() {
  const [params, setParams] = useSearchParams();
  const active = FILTERS.some((f) => f.id === params.get("filter")) ? params.get("filter") : "all";

  const shown =
    active === "all" ? projects : projects.filter((p) => p.categories.includes(active));

  const select = (id) => setParams(id === "all" ? {} : { filter: id }, { replace: true });

  return (
    <div className="page">
      <div className="container">
        <Reveal as="header">
          <p className="eyebrow">Work</p>
          <h1 className="page-title">Projects</h1>
          <p className="lede">
            Product thinking, engineering and design, from hackathon builds and
            Java games to brand concepts and prototypes.
          </p>
        </Reveal>

        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="filter"
              aria-pressed={active === f.id}
              onClick={() => select(f.id)}
            >
              {f.label}
              <span className="filter-count">{countFor(f.id)}</span>
            </button>
          ))}
        </div>

        {shown.length > 0 ? (
          <div className="card-grid" key={active}>
            {shown.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 80}>
                <ProjectCard project={p} index={projects.indexOf(p)} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="work-empty">
            <p className="eyebrow">In progress</p>
            <p>
              Product case studies are on the way: anonymized write-ups of the
              problems, tradeoffs and outcomes behind work I can’t show publicly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
