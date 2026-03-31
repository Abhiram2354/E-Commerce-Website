import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: 'auto', display: 'flex', gap: '2rem' }}>
      <div style={{ flex: 2 }}>
        <h2>Shipping</h2>
        <p>
          <strong>Address: </strong>
          {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
          {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
        </p>

        <h2>Payment Method</h2>
        <p>
          <strong>Method: </strong>
          {cart.paymentMethod}
        </p>

        <h2>Order Items</h2>
        {cart.cartItems.length === 0 ? (
          <div>Your cart is empty</div>
        ) : (
          <div>
            {cart.cartItems.map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px' }} />
                <Link to={`/product/${item._id}`}>{item.name}</Link>
                <span>
                  {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: 1 }}>
        <div className="card" style={{ padding: '1rem', border: '1px solid #ddd' }}>
          <h2>Order Summary</h2>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Items:</span>
            <span>${cart.itemsPrice}</span>
          </div>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Shipping:</span>
            <span>${cart.shippingPrice}</span>
          </div>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Tax:</span>
            <span>${cart.taxPrice}</span>
          </div>
          <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>${cart.totalPrice}</span>
          </div>
          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error?.data?.message || error.error}</div>}
          <button
            type="button"
            style={{ width: '100%', padding: '0.75rem' }}
            disabled={cart.cartItems.length === 0 || isLoading}
            onClick={placeOrderHandler}
          >
            Place Order
          </button>
          {isLoading && <div>Loading...</div>}
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
