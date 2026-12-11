import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="page page-narrow">
      <h1>Nothing here</h1>
      <p className="muted">That page doesn't exist, or the game hasn't dropped yet.</p>
      <Link to="/" className="btn btn-brand">Back to today's games</Link>
    </div>
  );
}
