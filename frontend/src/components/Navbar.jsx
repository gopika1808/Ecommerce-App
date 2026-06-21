import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">ShopEase</Link>

        <nav className="nav-links">
          <Link to="/">Catalog</Link>
          <Link to="/cart">Cart{itemsCount > 0 && <span className="badge">{itemsCount}</span>}</Link>

          {user ? (
            <>
              <Link to="/orders">My Orders</Link>
              {isAdmin && <Link to="/admin">Admin</Link>}
              <span className="user-greeting">Hi, {user.name}</span>
              <button className="link-button" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
