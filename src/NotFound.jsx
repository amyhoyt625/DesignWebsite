import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">Page not found</h1>
        <p className="lede">That page doesn’t exist or has moved.</p>
        <Link to="/work" className="btn btn-primary" style={{ marginTop: 32 }}>
          Browse work <span className="arrow">→</span>
        </Link>
      </div>
    </div>
  );
}
