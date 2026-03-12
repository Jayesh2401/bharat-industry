import { Link } from 'react-router-dom';
import Icon from '../shared/Icon';

function ProductCard({ id, image, title, description, categoryLabel, machineCount, sizeRange }) {
  return (
    <Link to={`/products/${id}`} className="product-card" data-reveal>
      <div className="product-media">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="product-body">
        <div className="product-meta-row">
          <span className="meta-pill">{categoryLabel}</span>
          <span className="meta-pill">{machineCount}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <small className="product-size">{sizeRange}</small>
        <span>
          View Details <Icon name="ArrowRight" className="icon-18" />
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
