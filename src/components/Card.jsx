import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/card.css';

const Card = ({ id, image, title, description, price, category }) => {
  const { addToCart } = useCart();

  return (
    <div className="card h-100 position-relative">
      {/* Category badge overlay */}
      <div className="category-badge">{category}</div>

      <img src={image} className="card-img-top" alt={title} />

      <div className="card-body d-flex flex-column">
        <h5 className="fw-bold">{title}</h5>
        <p className="flex-grow-1">{description}</p>
        <h4 className="fw-bold">$ {price}</h4>

        <div className="d-flex justify-content-between mt-3">
          <Link to={`/products/${id}`} className="btn btn-dark">
            View Details
          </Link>

          <button
            className="btn btn-dark"
            onClick={() =>
              addToCart({ id, image, title, price, category })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
