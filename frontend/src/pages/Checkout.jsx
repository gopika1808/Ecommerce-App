import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = itemsPrice + shippingPrice;

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setPlacing(true);
    try {
      const orderItems = cartItems.map((item) => ({ product: item.product, qty: item.qty }));
      const { data } = await api.post('/orders', {
        orderItems,
        shippingAddress: address,
        paymentMethod,
      });
      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    return <div className="container"><p>Your cart is empty.</p></div>;
  }

  return (
    <div className="container">
      <h1>Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>Shipping Address</h2>
          <input name="address" placeholder="Street address" value={address.address} onChange={handleChange} required />
          <input name="city" placeholder="City" value={address.city} onChange={handleChange} required />
          <input name="postalCode" placeholder="Postal code" value={address.postalCode} onChange={handleChange} required />
          <input name="country" placeholder="Country" value={address.country} onChange={handleChange} required />

          <h2>Payment Method</h2>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option>Cash on Delivery</option>
            <option>Credit Card</option>
            <option>PayPal</option>
          </select>

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={placing}>
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </form>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.product} className="summary-line">
              <span>{item.name} x {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="summary-line"><span>Items</span><span>${itemsPrice.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span>${shippingPrice.toFixed(2)}</span></div>
          <div className="summary-line total"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
