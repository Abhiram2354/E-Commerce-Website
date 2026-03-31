import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
  const { id: productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);

  const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  return (
    <>
      <Link className="btn btn-light my-3" to="/">
        Go Back
      </Link>
      {isLoading ? (
        <h2>Loading...</h2>
      ) : error ? (
        <div>{error?.data?.message || error.error}</div>
      ) : (
        <div className="product-details">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} style={{width:'100%'}}/>
          </div>
          <div className="product-details-info">
            <h3>{product.name}</h3>
            <p>Rating: {product.rating} from {product.numReviews} reviews</p>
            <p>Price: ${product.price}</p>
            <p>Description: {product.description}</p>
          </div>
          <div className="product-details-action">
            <div className="card">
              <p>Price: ${product.price}</p>
              <p>Status: {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</p>
              {product.countInStock > 0 && (
                <div>
                  Qty:
                  <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[...Array(product.countInStock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <button
                disabled={product.countInStock === 0}
                onClick={addToCartHandler}
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductScreen;
