import { Link } from 'react-router-dom';
import { useRef } from 'react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Seo from '../components/common/Seo';
import Icon from '../components/shared/Icon';
import useGsapReveal from '../hooks/useGsapReveal';

function IndustriesPage({ content }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Industries We Serve"
        description="Bharat Industries supplies stainless steel components, industrial steel products, precision parts, and fabrication solutions for automotive, construction, oil and gas, and manufacturing sectors."
        keywords="Bharat Industries industries served, steel industry supplier, stainless steel components for industry, automotive steel parts, construction fabrication, oil and gas components"
        path="/industries"
        image={content.items[0]?.image}
      />

      <section className="page-hero blue small">
        <Container>
          <h1>Industries We Serve</h1>
          <p>Delivering specialized manufacturing solutions across diverse industrial sectors.</p>
        </Container>
      </section>

      <section className="section-white">
        <Container className="stack-xl">
          {content.items.map((industry, index) => (
            <article key={industry.title} className={`two-col industry-row ${index % 2 ? 'reverse' : ''}`}>
              <div data-reveal>
                <div className="icon-circle"><Icon name={industry.icon} className="icon-28 accent" /></div>
                <h2>{industry.title}</h2>
                <p>{industry.description}</p>
                <div className="soft-card">
                  <h4>Our Capabilities</h4>
                  <ul>
                    {industry.capabilities.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <Button as={Link} to="/contact">Discuss Your Project</Button>
              </div>
              <img data-reveal src={industry.image} alt={industry.title} className="rounded-image industry-showcase-image" />
            </article>
          ))}
        </Container>
      </section>
    </div>
  );
}

export default IndustriesPage;
