import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <section className="page-hero">
        <div className="container" style={{ maxWidth: '760px', paddingTop: '48px', paddingBottom: '64px' }}>
          <span className="section-number">ERROR 404</span>
          <h1>Page Not Found (404)</h1>
          <p style={{ marginTop: '16px', fontSize: '17px', lineHeight: '1.7', color: 'var(--muted)' }}>
            The URL you requested does not exist on Bentoclay Tech. You can return to the homepage, browse our six attapulgite clay grades, or request a quote directly.
          </p>
          <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
            <Link to="/" className="btn btn-primary">
              Back to Home <span>↗</span>
            </Link>
            <Link to="/products" className="btn btn-secondary">
              View Product Grades <span>↗</span>
            </Link>
            <Link to="/contact#rfq" className="btn btn-outline">
              Request Quote <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
