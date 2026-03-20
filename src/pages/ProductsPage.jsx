import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Seo from '../components/common/Seo';
import ProductCard from '../components/cards/ProductCard';
import useGsapReveal from '../hooks/useGsapReveal';

const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'cnc', name: 'CNC Machinery' },
  { id: 'fabrication', name: 'Fabrication Tools' },
  { id: 'parts', name: 'Industrial Parts' },
  { id: 'automation', name: 'Automation Systems' },
];

const industries = [
  { id: 'all', name: 'All Industries' },
  { id: 'automotive', name: 'Automotive' },
  { id: 'construction', name: 'Construction' },
  { id: 'energy', name: 'Energy' },
  { id: 'manufacturing', name: 'Manufacturing' },
];

function ProductsPage({ products }) {
  const ref = useRef(null);
  useGsapReveal(ref);
  const [category, setCategory] = useState('all');
  const [industry, setIndustry] = useState('all');

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === 'all' || product.category === category;
        const matchesIndustry = industry === 'all' || product.industry === industry;
        return matchesCategory && matchesIndustry;
      }),
    [products, category, industry]
  );

  return (
    <div ref={ref}>
      <Seo
        title="Steel Products, Fabrication Solutions and Industrial Components"
        description="Browse Bharat Industries products including CNC systems, stainless steel components, fabrication tooling, welding systems, industrial parts, and heavy engineering solutions."
        keywords="Bharat Industries products, steel products manufacturer, stainless steel components, fabrication solutions, cnc machinery, welding systems, industrial parts"
        path="/products"
        image={products[0]?.image}
      />

      <section className="page-hero blue small">
        <Container>
          <h1>Our Products</h1>
          <p>Explore our comprehensive range of industrial manufacturing solutions.</p>
        </Container>
      </section>

      <section className="section-white">
        <Container className="products-layout">
          <aside className="filter-panel" data-reveal>
            <h3>Filters</h3>
            <p className="muted">Shortlist by manufacturing family and target industry.</p>
            <div>
              <h4>Category</h4>
              {categories.map((item) => (
                <label key={item.id}>
                  <input type="radio" checked={category === item.id} onChange={() => setCategory(item.id)} /> {item.name}
                </label>
              ))}
            </div>
            <div>
              <h4>Industry</h4>
              {industries.map((item) => (
                <label key={item.id}>
                  <input type="radio" checked={industry === item.id} onChange={() => setIndustry(item.id)} /> {item.name}
                </label>
              ))}
            </div>
            <Button className="btn-outline" onClick={() => { setCategory('all'); setIndustry('all'); }}>Clear Filters</Button>
          </aside>

          <div>
            <p className="muted" data-reveal>Showing {filtered.length} products</p>
            <div className="cards-grid products-grid">
              {filtered.map((product) => <ProductCard key={product.id} {...product} />)}
            </div>
            {!filtered.length ? (
              <div className="empty-state" data-reveal>
                <p>No products found matching your filters.</p>
                <Button onClick={() => { setCategory('all'); setIndustry('all'); }}>Clear Filters</Button>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="section-soft center">
        <Container data-reveal>
          <h2>Can't Find What You're Looking For?</h2>
          <p>We offer custom manufacturing solutions tailored to your requirements.</p>
          <Button as={Link} to="/contact" variant="ghost">Contact Us for Custom Solutions</Button>
        </Container>
      </section>
    </div>
  );
}

export default ProductsPage;
