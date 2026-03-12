import { useRef } from 'react';
import Container from '../common/Container';
import useGsapReveal from '../../hooks/useGsapReveal';

function StatsSection({ content, id }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="stats" ref={sectionRef}>
      <Container className="stats-grid">
        {content.map((stat) => (
          <article key={stat.label} className="stat-card" data-reveal>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </Container>
    </section>
  );
}

export default StatsSection;
