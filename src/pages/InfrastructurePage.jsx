import { useRef } from 'react';
import Container from '../components/common/Container';
import IconBox from '../components/cards/IconBox';
import Seo from '../components/common/Seo';
import Icon from '../components/shared/Icon';
import useGsapReveal from '../hooks/useGsapReveal';

function InfrastructurePage({ content }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Infrastructure and Manufacturing Facility"
        description="Explore Bharat Industries infrastructure including CNC machinery, fabrication stations, inspection labs, and steel manufacturing capacity for stainless steel and heavy fabrication projects."
        keywords="Bharat Industries infrastructure, steel manufacturing facility, cnc facility, fabrication shop, stainless steel plant, industrial manufacturing infrastructure"
        path="/infrastructure"
        image={content.facilities[0]?.image}
      />

      <section className="page-hero blue">
        <Container className="center" data-reveal>
          <h1>World-Class Infrastructure</h1>
          <p>Our 10,000+ sq ft facility is equipped with the latest CNC machinery and automation systems.</p>
        </Container>
      </section>

      <section className="section-white">
        <Container className="cards-grid four">
          <IconBox icon="Factory" title="10,000+ sq ft" description="Manufacturing facility" />
          <IconBox icon="Cog" title="50+ Machines" description="Advanced CNC equipment" />
          <IconBox icon="Users" title="100+ Employees" description="Skilled workforce" />
          <IconBox icon="Award" title="ISO Certified" description="Quality standards" />
        </Container>
      </section>

      <section className="section-soft">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Facility Tour</h2>
            <p>Three focused zones designed for clean workflow, inspection control, and heavy-duty output.</p>
          </div>
          <div className="cards-grid three">
            {content.facilities.map((item) => (
              <article key={item.title} className="gallery-card" data-reveal>
                <img src={item.image} alt={item.title} />
                <div className="gallery-copy">
                  <small>{item.label}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-white">
        <Container className="two-col">
          <div data-reveal>
            <h2>Advanced Machinery</h2>
            <p>Cutting-edge CNC and precision equipment ensuring quality and efficiency.</p>
            <ul className="machinery-list">
              {content.machinery.map((machine) => (
                <li key={machine.name}>
                  <span><Icon name="CheckCircle2" className="icon-18 accent" /> {machine.name}</span>
                  <small>{machine.quantity}</small>
                </li>
              ))}
            </ul>
          </div>
          <img
            data-reveal
            src="https://images.unsplash.com/photo-1767281075989-7571356d477e?auto=format&fit=crop&w=1080&q=80"
            alt="Machinery"
            className="rounded-image"
          />
        </Container>
      </section>
    </div>
  );
}

export default InfrastructurePage;
