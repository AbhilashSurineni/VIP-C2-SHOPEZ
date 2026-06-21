import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Shield } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const AuthPage = () => {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ username: '', email: '', password: '', usertype: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useShop();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (authMode === 'register' && !form.usertype) {
      setError('Please select a user account role.');
      return;
    }

    setSubmitting(true);

    if (authMode === 'register') {
      const res = await register(form.username, form.email, form.password, form.usertype);
      setSubmitting(false);
      if (res.success) {
        setSuccess('Account created successfully! Switching to Login...');
        setAuthMode('login');
        setForm((prev) => ({ ...prev, password: '' }));
      } else {
        setError(res.error || 'Failed to register account.');
      }
    } else {
      // In ShopEZ, admin accounts have a separate controller login in backend or we support checking if user is admin
      // Let's check user type. Wait, the backend has `POST /api/users/login` which logs in users.
      // Wait, in userRoutes: router.post('/login', loginUser);
      // Wait, in adminRoutes: router.post('/login', loginAdmin);
      // How do we know if we should call admin login?
      // Since the user is entering email and password, we can try logging in via users/login first.
      // If the email is registered as an Admin in MongoDB and logs in successfully, it returns `usertype: "Admin"`.
      // Wait, let's verify if there is any other admin login requirement.
      // In adminController.js, `loginAdmin` checks `Admin.findOne({ email })`.
      // So if the user is logging in as an admin (the credentials reside in the admin collection), we can try logging in via admin login endpoint if users/login fails or we can try both, or look at how `currentUser` is set.
      // Let's try log in via `users/login` first, and if it fails or if the user intends to log in as admin, let's fall back to `admin/login`.
      // Actually, let's write our context helper to try both or try them contextually.
      // Let's call `login` with `isAdminLogin: false`. If it succeeds, awesome.
      // If it fails with "Invalid email or password", let's try `login` with `isAdminLogin: true`.
      // This is extremely robust! It handles logins for both customers and admins seamlessly!
      
      let res = await login(form.email, form.password, false);
      if (!res.success) {
        // Fallback: try logging in as admin
        res = await login(form.email, form.password, true);
      }

      setSubmitting(false);
      if (res.success) {
        navigate('/catalog');
      } else {
        setError(res.error || 'Invalid credentials. Please verify your details.');
      }
    }
  };

  return (
    <main className="auth-view animate-scale" style={{ maxWidth: '440px', margin: '40px auto 80px' }}>
      <div className="auth-card">
        {/* Toggle tabs */}
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setAuthMode('login');
              setError('');
              setSuccess('');
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setAuthMode('register');
              setError('');
              setSuccess('');
            }}
          >
            Register
          </button>
        </div>

        <h1 className="auth-title" style={{ textAlign: 'center', marginBottom: '8px' }}>
          {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="auth-subtitle" style={{ textAlign: 'center', marginBottom: '24px' }}>
          {authMode === 'login' ? 'Log in to access your dashboard' : 'Join ShopEZ to shop premium brands'}
        </p>

        {error && <div className="auth-alert auth-alert-error">{error}</div>}
        {success && <div className="auth-alert auth-alert-success">{success}</div>}

        <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {authMode === 'register' && (
            <div className="form-group" style={{ position: 'relative' }}>
              <User
                size={18}
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleInputChange}
                required
                placeholder="Username"
                className="auth-input"
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 42px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  outline: 'none'
                }}
              />
            </div>
          )}

          <div className="form-group" style={{ position: 'relative' }}>
            <Mail
              size={18}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleInputChange}
              required
              placeholder="Email address"
              className="auth-input"
              style={{
                width: '100%',
                padding: '12px 14px 12px 42px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                outline: 'none'
              }}
            />
          </div>

          <div className="form-group" style={{ position: 'relative' }}>
            <Lock
              size={18}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleInputChange}
              required
              placeholder="Password"
              className="auth-input"
              style={{
                width: '100%',
                padding: '12px 14px 12px 42px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                outline: 'none'
              }}
            />
          </div>

          {authMode === 'register' && (
            <div className="form-group" style={{ position: 'relative' }}>
              <Shield
                size={18}
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <select
                name="usertype"
                value={form.usertype}
                onChange={handleInputChange}
                required
                className="auth-input select-input"
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 42px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  outline: 'none',
                  appearance: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="" disabled style={{ color: 'var(--text-muted)' }}>
                  Select Account Role
                </option>
                <option value="Customer">Customer</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px', borderRadius: '12px', marginTop: '10px' }}
          >
            {submitting ? 'Authenticating...' : authMode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </div>
    </main>
  );
};

export default AuthPage;
