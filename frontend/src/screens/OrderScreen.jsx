import { useParams, Link } from 'react-router-dom';
import { useGetOrderDetailsQuery, usePayOrderMutation, useDeliverOrderMutation } from '../slices/ordersApiSlice';
import { useSelector } from 'react-redux';

const OrderScreen = () => {
  const { id: orderId } = useParams();
  const { userInfo } = useSelector((state) => state.auth);

  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();

  const deliverOrderHandler = async () => {
    try {
      await deliverOrder(orderId).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const payOrderHandler = async () => {
    try {
      await payOrder({ orderId, details: { id: Date.now().toString(), status: 'COMPLETED', email_address: userInfo.email } }).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  return isLoading ? (
    <h2>Loading...</h2>
  ) : error ? (
    <div style={{ color: 'red' }}>{error?.data?.message || error.error}</div>
  ) : (
    <div style={{ maxWidth: '800px', margin: 'auto', display: 'flex', gap: '2rem' }}>
      <div style={{ flex: 2 }}>
        <h1>Order {order._id}</h1>
        <h2>Shipping</h2>
        <p>
          <strong>Name: </strong> {order.user.name}
        </p>
        <p>
          <strong>Email: </strong>{' '}
          <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
        </p>
        <p>
          <strong>Address: </strong>
          {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
          {order.shippingAddress.postalCode}, {order.shippingAddress.country}
        </p>
        {order.isDelivered ? (
          <div style={{ background: '#d4edda', color: '#155724', padding: '1rem', marginTop: '1rem' }}>
            Delivered on {order.deliveredAt}
          </div>
        ) : (
          <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', marginTop: '1rem' }}>
            Not Delivered
          </div>
        )}

        <h2>Payment Method</h2>
        <p>
          <strong>Method: </strong>
          {order.paymentMethod}
        </p>
        {order.isPaid ? (
          <div style={{ background: '#d4edda', color: '#155724', padding: '1rem', marginTop: '1rem' }}>
            Paid on {order.paidAt}
          </div>
        ) : (
          <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', marginTop: '1rem' }}>
            Not Paid
          </div>
        )}

        <h2>Order Items</h2>
        {order.orderItems.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', padding: '1rem', borderBottom: '1px solid #ddd' }}>
            <img src={item.image} alt={item.name} style={{ width: '50px' }} />
            <Link to={`/product/${item.product}`}>{item.name}</Link>
            <span>
              {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }}>
        <div className="card" style={{ padding: '1rem', border: '1px solid #ddd' }}>
          <h2>Order Summary</h2>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Items:</span>
            <span>${order.itemsPrice}</span>
          </div>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Shipping:</span>
            <span>${order.shippingPrice}</span>
          </div>
          <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Tax:</span>
            <span>${order.taxPrice}</span>
          </div>
          <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>${order.totalPrice}</span>
          </div>

          {!order.isPaid && (
            <div>
              {loadingPay && <h2>Loading...</h2>}
              <button onClick={payOrderHandler} style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem' }}>
                Simulate Payment
              </button>
            </div>
          )}

          {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
            <div>
              {loadingDeliver && <h2>Loading...</h2>}
              <button onClick={deliverOrderHandler} style={{ width: '100%', padding: '0.75rem' }}>
                Mark As Delivered
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderScreen;
