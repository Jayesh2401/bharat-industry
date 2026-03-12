import { useRef } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import useGsapReveal from '../../hooks/useGsapReveal';

function CtaSection({ content, id }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="cta" ref={sectionRef}>
      <Container className="cta-inner" data-reveal>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
        <Button>{content.button}</Button>
      </Container>
    </section>
  );
}

export default CtaSection;
