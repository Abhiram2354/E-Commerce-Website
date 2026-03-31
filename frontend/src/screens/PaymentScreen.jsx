import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentScreen = () => {
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <h1>Payment Method</h1>
      <form onSubmit={submitHandler}>
        <div style={{ marginBottom: '1rem' }}>
          <h3>Select Method</h3>
          <div>
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="PayPal"
                checked
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              {' '}PayPal or Credit Card
            </label>
          </div>
        </div>
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>
          Continue
        </button>
      </form>
    </div>
  );
};

export default PaymentScreen;
