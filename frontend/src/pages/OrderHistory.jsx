import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';

const statusClass = (status) => `status-pill status-${status.toLowerCase()}`;

const OrderHistory = () => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [singleOrder, setSingleOrder] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const { data } = await api.get(`/orders/${id}`);
          setSingleOrder(data);
        } else {
          const { data } = await api.get('/orders/myorders');
          setOrders(data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;

  if (singleOrder) {
    const o = singleOrder;
    return (
      <div className="container">
        <h1>Order #{o._id.slice(-8).toUpperCase()}</h1>
        <p><span className={statusClass(o.status)}>{o.status}</span></p>
        <h2>Shipping Address</h2>
        <p>{o.shippingAddress.address}, {o.shippingAddress.city}, {o.shippingAddress.postalCode}, {o.shippingAddress.country}</p>
        <h2>Payment Method</h2>
        <p>{o.paymentMethod}</p>
        <h2>Items</h2>
        {o.orderItems.map((item) => (
          <div key={item.product} className="summary-line">
            <span>{item.name} x {item.qty}</span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
        <hr />
        <div className="summary-line"><span>Items</span><span>${o.itemsPrice.toFixed(2)}</span></div>
        <div className="summary-line"><span>Shipping</span><span>${o.shippingPrice.toFixed(2)}</span></div>
        <div className="summary-line total"><span>Total</span><span>${o.totalPrice.toFixed(2)}</span></div>
        <Link to="/orders">&larr; Back to orders</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>My Orders</h1>
      {orders.length === 0 && <p>You haven't placed any orders yet.</p>}
      <table className="orders-table">
        <thead>
          <tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id.slice(-8).toUpperCase()}</td>
              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              <td>${o.totalPrice.toFixed(2)}</td>
              <td><span className={statusClass(o.status)}>{o.status}</span></td>
              <td><Link to={`/orders/${o._id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderHistory;
