import React from 'react';
import { useNavigate } from 'react-router-dom';

const Admin: React.FC = () => {
  const role = localStorage.getItem('role');
  const navigate = useNavigate();
  if (role !== 'admin') {
    return (
      <div>
        <h1>Access denied</h1>
        <p>You must be an admin to view this page.</p>
        <button onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, admin. (Demo page)</p>
    </div>
  );
};

export default Admin;
