import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="product-info">
        <Link to={`/product/${product._id}`}>
          <strong>{product.name}</strong>
        </Link>
        <div className="rating">
          <span>{product.rating} from {product.numReviews} reviews</span>
        </div>
        <h3>${product.price}</h3>
      </div>
    </div>
  );
};

export default Product;
