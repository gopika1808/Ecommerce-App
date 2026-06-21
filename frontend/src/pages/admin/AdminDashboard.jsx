import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminDashboard = () => {
  const location = useLocation();
  const isRoot = location.pathname === '/admin';

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <div className="admin-tabs">
        <Link className={location.pathname.includes('products') ? 'active' : ''} to="/admin/products">Manage Products</Link>
        <Link className={location.pathname.includes('orders') ? 'active' : ''} to="/admin/orders">Manage Orders</Link>
      </div>
      {isRoot && <p>Select a section above to manage products or orders.</p>}
      <Outlet />
    </div>
  );
};

export default AdminDashboard;
