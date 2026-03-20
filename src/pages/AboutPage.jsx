import { useRef } from 'react';
import Container from '../components/common/Container';
import Seo from '../components/common/Seo';
import Icon from '../components/shared/Icon';
import useGsapReveal from '../hooks/useGsapReveal';

function AboutPage({ content }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="About Bharat Industries"
        description="Learn about Bharat Industries, a steel industry company with precision engineering capability, stainless steel fabrication expertise, and dependable manufacturing systems for industrial buyers."
        keywords="about Bharat Industries, steel industry company, stainless steel manufacturer, precision engineering company, steel fabrication manufacturer"
        path="/about"
        image={content.hero.image}
      />

      <section className="page-hero blue">
        <Container className="two-col">
          <div>
            <h1 data-reveal>{content.hero.title}</h1>
            <p data-reveal>{content.hero.description}</p>
          </div>
          <img src={content.hero.image} alt="Manufacturing Facility" className="rounded-image" data-reveal />
        </Container>
      </section>

      <section className="section-white">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Our Story</h2>
            <p>Built on quality discipline, reliable execution, and practical innovation for industrial buyers.</p>
          </div>
          <div className="cards-grid three">
            {content.values.map((item) => (
              <article key={item.title} className="value-card" data-reveal>
                <div className="icon-circle"><Icon name={item.icon} className="icon-28 accent" /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-soft">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Our Journey</h2>
            <p>Key milestones that shaped our production standards and scale.</p>
          </div>
          <div className="journey-stepper">
            {content.timeline.map((item, index) => (
              <article key={item.year} className="journey-step" data-reveal>
                <div className="journey-rail" aria-hidden="true">
                  <span className="journey-marker">{index + 1}</span>
                </div>
                <div className="timeline-card journey-card">
                  <div className="year-badge">{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

export default AboutPage;
