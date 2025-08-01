import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout } from '../../redux/reducers/authSlice';

export default function Header() {
  const auth = useSelector((state) => state?.auth);
  const cart = useSelector((state) => state?.cart);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="bg-white border-bottom shadow-sm">
      <div className="container py-3 d-flex justify-content-between align-items-center">
        <Link to="/" className="fs-3 fw-bold text-primary text-decoration-none">
          ShopifyX
        </Link>

        <nav>
          <Link to="/" className="text-dark text-decoration-none me-4">
            Home
          </Link>

          {auth?.role === 'admin' && (
            <Link to="/admin/all-product" className="text-dark text-decoration-none me-4">
              Admin
            </Link>
          )}

          {auth?.role === 'user' && (
            <Link to="/user/cart" className="text-dark text-decoration-none me-4">
              Cart{' '}
              <span className="badge bg-danger ms-1">
                {cart?.items?.length}
              </span>
            </Link>
          )}

          {auth?.token ? (
            <span
              onClick={handleLogout}
              style={{ cursor: 'pointer' }}
              className="text-dark text-decoration-none"
            >
              Logout
            </span>
          ) : (
            <Link to="/user/login" className="text-dark text-decoration-none">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
