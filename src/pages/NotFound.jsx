import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";

export default function NotFound() {
  return (
    <PageTransition title="Page not found">
      <div className="wrap center">
        <h1 className="grad">404</h1>
        <p className="mu">This page doesn’t exist.</p>
        <Link className="btn primary" to="/">Back home</Link>
      </div>
    </PageTransition>
  );
}
