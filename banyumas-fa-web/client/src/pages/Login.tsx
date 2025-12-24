import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await api.login(username, password);
      api.setToken(data.token);
      localStorage.setItem('username', data.user.username || '');
      localStorage.setItem('role', data.user.role);
      if (data.user.role === 'admin') navigate('/admin');
      else navigate('/');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="page-login">
      <h1>Login</h1>
      <form onSubmit={submit} className="login-form">
        <label>
          Username
          <input value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <button type="submit">Login</button>
        {error && <div className="error">{error}</div>}
      </form>
      <div className="hint">
        <p>Test accounts: <strong>admin/adminpass</strong> or <strong>user/userpass</strong></p>
      </div>
    </div>
  );
};

export default Login;
