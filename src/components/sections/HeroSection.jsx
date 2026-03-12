import { useRef } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import useGsapReveal from '../../hooks/useGsapReveal';

function HeroSection({ content, id }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="hero" ref={sectionRef}>
      <Container className="hero-grid">
        <div>
          <span className="badge" data-reveal>
            {content.badge}
          </span>
          <h1 data-reveal>{content.title}</h1>
          <p data-reveal>{content.description}</p>
          <div className="hero-actions" data-reveal>
            <Button as="a" href="#contact">
              {content.primaryCta}
            </Button>
            <Button as="a" variant="ghost" href="#industries">
              {content.secondaryCta}
            </Button>
          </div>
        </div>

        <aside className="hero-panel" data-reveal>
          <h3>Why teams choose us</h3>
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

export default HeroSection;
