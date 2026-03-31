import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';

const Header = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="header" style={{ padding: '1rem 5%', display: 'flex', justifyContent: 'space-between', backgroundColor: '#333', color: '#fff' }}>
      <div className="logo">
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
          <h1>ProShop</h1>
        </Link>
      </div>
      <nav>
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
          <li>
            <Link to="/cart" style={{ color: '#fff', textDecoration: 'none' }}>
              <FaShoppingCart /> Cart
            </Link>
          </li>
          {userInfo ? (
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link to="/profile" style={{ color: '#fff', textDecoration: 'none' }}>
                <FaUser /> {userInfo.name}
              </Link>
              {userInfo.isAdmin && (
                <>
                  <Link to="/admin/orderlist" style={{ color: '#fff', textDecoration: 'none' }}>Orders</Link>
                  <Link to="/admin/userlist" style={{ color: '#fff', textDecoration: 'none' }}>Users</Link>
                  <Link to="/admin/productlist" style={{ color: '#fff', textDecoration: 'none' }}>Products</Link>
                </>
              )}
              <button onClick={logoutHandler} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>
                <FaUser /> Sign In
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
