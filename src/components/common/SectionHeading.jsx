function SectionHeading({ title, description }) {
  return (
    <header className="section-heading" data-reveal>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}

export default SectionHeading;
