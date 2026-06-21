import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, LogOut, LayoutDashboard, Sun, Moon } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Header = () => {
  const { currentUser, cart, searchTerm, setSearchTerm, fetchProducts, logout, theme, toggleTheme } = useShop();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts({ search: searchTerm });
    navigate('/catalog');
  };

  const handleLogoClick = () => {
    setSearchTerm('');
    fetchProducts({ search: '' });
    navigate('/');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="app-header">
      <div className="logo-section" onClick={handleLogoClick}>
        <div className="logo-icon">S</div>
        <span className="logo-text">ShopEZ</span>
      </div>

      <nav className="header-nav">
        <Link to="/catalog" className="nav-link">
          Catalog
        </Link>
      </nav>

      <form onSubmit={handleSearchSubmit} className="header-search-form" style={{ display: 'flex', flexGrow: 0.5, margin: '0 20px', position: 'relative' }}>
        <input
          type="text"
          placeholder="Search Electronics, Fashion, Mobiles, etc."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          style={{
            width: '100%',
            padding: '12px 48px 12px 20px',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-input)',
            color: 'var(--text-primary)',
            outline: 'none',
            fontSize: '14px',
            transition: 'var(--transition-smooth)'
          }}
        />
        <button
          type="submit"
          className="search-btn"
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'var(--primary-gradient)',
            border: 'none',
            color: 'white',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
        >
          <Search size={16} />
        </button>
      </form>

      <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          type="button"
          onClick={toggleTheme}
          className="theme-toggle-btn"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <Link to="/cart" className="cart-trigger nav-link cart-icon-wrapper" style={{ position: 'relative' }}>
          <ShoppingBag size={22} style={{ color: 'var(--text-primary)' }} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        {!currentUser ? (
          <Link to="/auth" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '10px' }}>
            Login
          </Link>
        ) : (
          <div style={{ position: 'relative' }}>
            <div
              className="user-badge"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
              <div className="user-avatar">
                {currentUser.username ? currentUser.username[0].toUpperCase() : 'U'}
              </div>
              <span className="username-display" style={{ fontWeight: '500' }}>
                {currentUser.username}
              </span>
            </div>

            {dropdownOpen && (
              <div
                className="user-dropdown-menu"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '120%',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 100,
                  width: '180px',
                  overflow: 'hidden',
                  backdropFilter: 'var(--glass-blur)',
                  animation: 'fadeIn 0.2s ease forwards'
                }}
              >
                <Link
                  to="/profile"
                  className="dropdown-item"
                  onClick={() => setDropdownOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'var(--transition-smooth)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <User size={16} />
                  My Orders
                </Link>

                {currentUser.isAdmin && (
                  <Link
                    to="/admin"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 16px',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transition: 'var(--transition-smooth)',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                    }}
                  >
                    <LayoutDashboard size={16} />
                    Admin Area
                  </Link>
                )}

                <div
                  className="dropdown-item"
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                    navigate('/');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    color: 'var(--danger-color)',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <LogOut size={16} />
                  Logout
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
