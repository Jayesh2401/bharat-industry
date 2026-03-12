import { useRef } from 'react';
import Container from '../../common/Container';
import SectionHeading from '../../common/SectionHeading';
import useGsapReveal from '../../../hooks/useGsapReveal';

function ValuesSection({ id, content }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="about-values" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} description={content.description} />
        <div className="values-grid">
          {content.items.map((item) => (
            <article key={item.title} className="value-card" data-reveal>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ValuesSection;
