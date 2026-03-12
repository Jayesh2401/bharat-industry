import { useRef } from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import useGsapReveal from '../../hooks/useGsapReveal';

function ProcessSection({ content, id }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="process" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} />
        <ol className="steps-grid">
          {content.steps.map((step, index) => (
            <li key={step.title} className="step-card" data-reveal>
              <p className="step-index">0{index + 1}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export default ProcessSection;
