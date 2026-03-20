import { Link, Navigate, useParams } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Seo from '../components/common/Seo';
import ProductCard from '../components/cards/ProductCard';
import Icon from '../components/shared/Icon';

function ProductDetailPage({ products }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const relatedProducts = products.filter((item) => item.id !== id && item.industry === product?.industry).slice(0, 3);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div>
      <Seo
        title={product.title}
        description={`${product.title} by Bharat Industries for ${product.industryLabel.toLowerCase()} applications. ${product.description}`}
        keywords={`${product.title}, Bharat Industries, ${product.categoryLabel}, ${product.materialType}, ${product.industryLabel}, stainless steel components, industrial steel products`}
        path={`/products/${product.id}`}
        image={product.image}
        type="product"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.title,
          description: product.description,
          image: product.image,
          brand: {
            '@type': 'Brand',
            name: 'Bharat Industries',
          },
          material: product.materialType,
          category: product.categoryLabel,
        }}
      />

      <section className="page-hero blue small">
        <Container>
          <h1>{product.title}</h1>
          <p>{product.heroText}</p>
        </Container>
      </section>
      <section className="section-white">
        <Container className="two-col product-detail-layout">
          <div className="product-detail-media">
            <img src={product.image} alt={product.title} className="rounded-image detail-image" />
          </div>
          <div className="product-detail-copy">
            <div className="product-meta-row">
              <span className="meta-pill">{product.categoryLabel}</span>
              <span className="meta-pill">{product.industryLabel}</span>
            </div>
            <h2>Product Overview</h2>
            <p>{product.description}</p>
            <div className="detail-stats">
              <article>
                <strong>{product.machineCount}</strong>
                <span>Machine Capacity</span>
              </article>
              <article>
                <strong>{product.materialType}</strong>
                <span>Material Type</span>
              </article>
              <article>
                <strong>{product.sizeRange}</strong>
                <span>Size Range</span>
              </article>
            </div>
            <div className="hero-actions">
              <Button as={Link} to="/contact" variant="ghost">Request Quote</Button>
              <Button as={Link} to="/products" className="btn-outline">Back to Products</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-soft">
        <Container className="cards-grid three detail-card-grid">
          <article className="soft-card detail-card">
            <h3>Key Features</h3>
            <ul className="detail-list">
              {product.features.map((item) => (
                <li key={item}>
                  <Icon name="CheckCircle2" className="icon-18 accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="soft-card detail-card">
            <h3>Applications</h3>
            <ul className="detail-list">
              {product.applications.map((item) => (
                <li key={item}>
                  <Icon name="CheckCircle2" className="icon-18 accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="soft-card detail-card">
            <h3>Industries Served</h3>
            <ul className="detail-list">
              {product.industriesServed.map((item) => (
                <li key={item}>
                  <Icon name="CheckCircle2" className="icon-18 accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>

      <section className="section-white">
        <Container>
          <div className="section-head">
            <h2>Technical Specifications</h2>
            <p>Operational details visible before enquiry so buyers can shortlist faster.</p>
          </div>
          <div className="cards-grid four spec-grid">
            {product.specifications.map((item) => (
              <article key={item.label} className="spec-card">
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-soft">
        <Container>
          <div className="section-head">
            <h2>Related Solutions</h2>
            <p>Additional products commonly selected for the same industry workflow.</p>
          </div>
          <div className="cards-grid products-grid">
            {relatedProducts.map((item) => <ProductCard key={item.id} {...item} />)}
          </div>
        </Container>
      </section>
    </div>
  );
}

export default ProductDetailPage;
