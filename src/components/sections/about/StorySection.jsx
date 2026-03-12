import { useRef } from 'react';
import Container from '../../common/Container';
import SectionHeading from '../../common/SectionHeading';
import useGsapReveal from '../../../hooks/useGsapReveal';

function StorySection({ id, content }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="about-story" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} description={content.description} />
        <div className="story-grid">
          {content.blocks.map((block) => (
            <article key={block.title} className="story-card" data-reveal>
              <h3>{block.title}</h3>
              <p>{block.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StorySection;
