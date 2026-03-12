import { useRef } from 'react';
import Container from '../../common/Container';
import Button from '../../common/Button';
import useGsapReveal from '../../../hooks/useGsapReveal';

function AboutHeroSection({ content }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section className="about-hero" ref={sectionRef}>
      <Container className="about-hero-grid">
        <div>
          <span className="badge" data-reveal>
            {content.badge}
          </span>
          <h1 data-reveal>{content.title}</h1>
          <p data-reveal>{content.description}</p>
          <div className="hero-actions" data-reveal>
            <Button as="a" href="#story">
              {content.primaryCta}
            </Button>
            <Button as="a" variant="ghost" href="#contact">
              {content.secondaryCta}
            </Button>
          </div>
        </div>

        <aside className="about-hero-panel" data-reveal>
          {content.image ? (
            <img className="about-hero-image" src={content.image} alt={content.imageAlt || content.panelTitle} />
          ) : null}
          <h3>{content.panelTitle}</h3>
          <ul>
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}

export default AboutHeroSection;
