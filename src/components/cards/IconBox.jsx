import Icon from '../shared/Icon';

function IconBox({ icon, title, description, variant = 'light' }) {
  return (
    <article className={`icon-box icon-box-${variant}`} data-reveal>
      <div className="icon-wrap">
        <Icon name={icon} className="icon-32" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default IconBox;
