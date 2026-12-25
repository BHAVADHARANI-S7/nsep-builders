import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x text-center">
        <h1 className="text-4xl font-bold">Page not found</h1>
        <p className="mt-4 text-ink-muted">The page you are looking for does not exist.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/" className="btn-dark">Go Home</Link>
          <Link to="/services" className="btn-outline">View Services</Link>
        </div>
      </div>
    </section>
  );
}
