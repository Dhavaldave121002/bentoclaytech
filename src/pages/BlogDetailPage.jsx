import { Fragment } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogArticles } from '../data/blogData';
import { products } from '../data/products';
import RfqForm from '../components/RfqForm';
import NotFoundPage from './NotFoundPage';
import { BRAND_NAME, getWhatsAppUrl } from '../data/site.config';

const getImageSize = (src = '') => {
  if (src.includes('why-quality-lab')) return { width: 1774, height: 887 };
  if (src.includes('product-range')) return { width: 1672, height: 941 };
  return { width: 1254, height: 1254 };
};

export default function BlogDetailPage() {
  const { slug } = useParams();
  const article = blogArticles.find(a => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const featuredProduct = article.productId ? products.find(p => p.id === article.productId) : null;
  const heroImgDims = getImageSize(article.image);

  return (
    <main>
      <section className="page-hero blog-detail-hero">
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link to="/blog" className="blog-back-btn">
            ← Back to Blog
          </Link>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '12.5px', color: 'var(--green)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{article.category}</span>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{article.date}</span>
          </div>
          <h1 style={{ lineHeight: '1.25', fontSize: 'clamp(28px, 4vw, 42px)', margin: '0 0 14px 0' }}>{article.title}</h1>
          {article.excerpt && (
            <p className="blog-hero-lead" style={{ fontSize: '16.5px', lineHeight: '1.6', color: 'var(--muted)', margin: '0 0 18px 0' }}>
              {article.excerpt}
            </p>
          )}
          <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '16px 0 0' }}>
            <a href="#blog-rfq" className="btn btn-primary" title="Request commercial quote for this mineral grade">
              Request Quote <span>↓</span>
            </a>
            <a
              href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I was reading your article "${article.title}" and would like to request technical specifications and quote.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              title="Direct WhatsApp inquiry about this article"
            >
              WhatsApp <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="article-content" style={{ padding: '0 0 100px' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ background: '#fbf9f6', borderRadius: '12px', border: '1px solid #ebdccb', padding: '20px', marginBottom: '40px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={article.image}
              alt={article.imageAlt}
              width={heroImgDims.width}
              height={heroImgDims.height}
              loading="eager"
              decoding="async"
              fetchpriority="high"
              style={{ maxWidth: '100%', maxHeight: '420px', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </div>
          
          <div className="blog-article-prose" style={{ fontSize: '17px', lineHeight: '1.85', color: 'var(--ink)' }}>
            {article.content.split('\n\n').map((block, i) => {
              const trimmed = block.trim();
              if (!trimmed) return null;

              const parseFormatting = (text) => {
                return text
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="seo-keyword-link" title="$1">$1</a>');
              };

              const renderBodyBlock = (bodyText, keyPrefix) => {
                const bodyTrimmed = bodyText.trim();
                if (!bodyTrimmed) return null;

                const groups = [];
                for (const rawLine of bodyTrimmed.split('\n')) {
                  const line = rawLine.trim();
                  if (!line) continue;
                  const type = line.startsWith('- ')
                    ? 'ul'
                    : /^\d+\.\s+/.test(line)
                      ? 'ol'
                      : 'p';
                  const last = groups[groups.length - 1];
                  if (last && last.type === type) {
                    last.lines.push(line);
                  } else {
                    groups.push({ type, lines: [line] });
                  }
                }

                return groups.map((group, gIdx) => {
                  const key = `${keyPrefix}-${gIdx}`;
                  if (group.type === 'ul') {
                    return (
                      <ul key={key} style={{ paddingLeft: '24px', marginBottom: '24px', color: 'var(--ink)' }}>
                        {group.lines.map((item, j) => (
                          <li key={j} style={{ marginBottom: '10px' }}>
                            <span dangerouslySetInnerHTML={{ __html: parseFormatting(item.replace(/^-\s+/, '')) }} />
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (group.type === 'ol') {
                    return (
                      <ol key={key} style={{ paddingLeft: '24px', marginBottom: '24px', color: 'var(--ink)' }}>
                        {group.lines.map((item, j) => (
                          <li key={j} style={{ marginBottom: '10px' }}>
                            <span dangerouslySetInnerHTML={{ __html: parseFormatting(item.replace(/^\d+\.\s+/, '')) }} />
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  return (
                    <p
                      key={key}
                      style={{ marginBottom: '22px' }}
                      dangerouslySetInnerHTML={{ __html: parseFormatting(group.lines.join(' ')) }}
                    />
                  );
                });
              };

              if (trimmed.startsWith('### ')) {
                const newlineIdx = trimmed.indexOf('\n');
                const headingText = (newlineIdx === -1 ? trimmed : trimmed.slice(0, newlineIdx))
                  .replace(/^###\s+/, '')
                  .trim();
                const restText = newlineIdx === -1 ? '' : trimmed.slice(newlineIdx + 1).trim();
                return (
                  <Fragment key={i}>
                    <h3 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--green)', margin: '36px 0 16px', fontFamily: 'Manrope, sans-serif' }}>
                      {headingText}
                    </h3>
                    {restText ? renderBodyBlock(restText, `${i}-body`) : null}
                  </Fragment>
                );
              }

              return renderBodyBlock(trimmed, `${i}`);
            })}
          </div>

          {featuredProduct && (
            <div className="blog-featured-card" style={{ marginTop: '48px', padding: '24px 28px', background: '#ffffff', border: '2px solid #5e361f', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap', boxShadow: '0 6px 20px rgba(94, 54, 31, 0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px', minWidth: '260px' }}>
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.form === 'Granules'
                    ? `Bowl of ${featuredProduct.shortName || featuredProduct.name} attapulgite granules`
                    : `Bowl of ${featuredProduct.shortName || featuredProduct.name} attapulgite powder`}
                  width="80"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '10px', border: '1px solid #ebdccb', background: '#faf6f0' }}
                />
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>FEATURED ATTAPULGITE GRADE</span>
                  <h4 style={{ margin: '3px 0', fontSize: '19px', color: 'var(--green)', fontWeight: 800 }}>{featuredProduct.name}</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>{featuredProduct.tagline}</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link to={`/products/${featuredProduct.slug}`} className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '13.5px' }}>
                  {featuredProduct.name} <span>↗</span>
                </Link>
                <a href="#blog-rfq" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '13.5px' }}>
                  Request Grade Quote <span>↓</span>
                </a>
              </div>
            </div>
          )}

          <div style={{ marginTop: '50px', padding: '36px', background: '#fdfbf7', border: '1px solid #ebdccb', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '12px', fontSize: '20px' }}>Looking for High-Performance Attapulgite?</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '24px', maxWidth: '540px', margin: '0 auto 24px' }}>
              Bento Clay Tech manufactures API 13A drilling clays, coatings thixotropes, foundry binders and absorbent granules in Bhavnagar, Gujarat.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary">Explore Products <span>→</span></Link>
              <Link to="/contact#rfq" className="btn btn-secondary">Request Specification Quote <span>↗</span></Link>
            </div>
          </div>

          <div style={{ marginTop: '48px' }}>
            <RfqForm
              id="blog-rfq"
              defaultProduct={featuredProduct ? featuredProduct.slug : ''}
              heading="Request Samples & Quotation"
              subheading="Need lab evaluation samples, published data sheets or bulk dispatch pricing? Submit your requirement below."
              sourceLabel={`/blog/${article.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Related Products & Quick Navigation */}
      <section className="related-links-strip" style={{ background: '#fdfbf7', borderTop: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>POPULAR ATTAPULGITE MINERAL GRADES</span>
            <Link to="/contact#rfq" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Request Technical Support ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link" title="Salt Gel Attapulgite Drilling Clay">Salt Gel Drilling Clay ↗</Link>
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link" title="API 13A Section 12 Attapulgite Powder">API 13A Section 12 Powder ↗</Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link" title="325 Mesh Attapulgite Powder Supplier">325 Mesh Micronized Attapulgite ↗</Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link" title="Flux Fine 200 Attapulgite for Foundry">Flux Fine-200 Foundry Clay ↗</Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link" title="Attapulgite for Animal Feed and Agriculture">Attapulgite Natural Powder ↗</Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link" title="Attapulgite Granules Supplier for Cat Litter">1-5 mm Attapulgite Granules ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
