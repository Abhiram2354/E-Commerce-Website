import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  useGetUserDetailsQuery,
  useUpdateUserMutation,
} from '../../slices/usersApiSlice';

const UserEditScreen = () => {
  const { id: userId } = useParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const {
    data: user,
    isLoading,
    error,
    refetch,
  } = useGetUserDetailsQuery(userId);

  const [updateUser, { isLoading: loadingUpdate }] = useUpdateUserMutation();

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setIsAdmin(user.isAdmin);
    }
  }, [user]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateUser({ userId, name, email, isAdmin }).unwrap();
      refetch();
      navigate('/admin/userlist');
    } catch (err) {
      console.error(err?.data?.message || err.error);
    }
  };

  return (
    <>
      <Link to="/admin/userlist" className="btn btn-light my-3">
        Go Back
      </Link>
      <div style={{ maxWidth: '400px', margin: 'auto' }}>
        <h1>Edit User</h1>
        {loadingUpdate && <h2>Loading...</h2>}
        {isLoading ? (
          <h2>Loading...</h2>
        ) : error ? (
          <div style={{ color: 'red' }}>{error?.data?.message || error.error}</div>
        ) : (
          <form onSubmit={submitHandler}>
            <div style={{ marginBottom: '1rem' }}>
              <label>Name</label>
              <br />
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Email Address</label>
              <br />
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>
                <input
                  type="checkbox"
                  checked={isAdmin}
                  onChange={(e) => setIsAdmin(e.target.checked)}
                />{' '}
                Is Admin
              </label>
            </div>
            
            <button type="submit" style={{ padding: '0.5rem 1rem' }}>
              Update
            </button>
          </form>
        )}
      </div>
    </>
  );
};

export default UserEditScreen;
