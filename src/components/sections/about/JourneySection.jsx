import { useRef } from 'react';
import Container from '../../common/Container';
import SectionHeading from '../../common/SectionHeading';
import useGsapReveal from '../../../hooks/useGsapReveal';

function JourneySection({ id, content }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="about-journey" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} description={content.description} />
        <ol className="journey-list">
          {content.milestones.map((item) => (
            <li key={item.year} className="journey-item" data-reveal>
              <p className="journey-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export default JourneySection;
