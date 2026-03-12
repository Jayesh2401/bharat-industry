import { useRef } from 'react';
import Container from '../../common/Container';
import SectionHeading from '../../common/SectionHeading';
import useGsapReveal from '../../../hooks/useGsapReveal';

function TeamSection({ id, content }) {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section id={id} className="about-team" ref={sectionRef}>
      <Container>
        <SectionHeading title={content.title} description={content.description} />
        <div className="team-grid">
          {content.members.map((member) => (
            <article key={member.name} className="team-card" data-reveal>
              {member.image ? (
                <img className="team-photo" src={member.image} alt={member.name} />
              ) : (
                <div className="team-avatar" aria-hidden="true">
                  {member.initials}
                </div>
              )}
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p>{member.bio}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TeamSection;
