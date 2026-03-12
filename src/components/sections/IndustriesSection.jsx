import { useRef } from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import useGsapReveal from '../../hooks/useGsapReveal';

function IndustriesSection({ content, id }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="industries" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} description={content.description} />
        <div className="industries-grid">
          {content.cards.map((card) => (
            <article key={card.title} className="industry-card" data-reveal>
              <span>{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default IndustriesSection;
