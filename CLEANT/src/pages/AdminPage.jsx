import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  DollarSign,
  PlusCircle,
  Trash2,
  ShieldCheck,
  Package
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

const AdminPage = () => {
  const navigate = useNavigate();
  const {
    currentUser,
    adminStats,
    adminUsers,
    adminOrders,
    allAdminOrders,
    loadingAdmin,
    fetchAdminDashboard,
    fetchAdminUsersList,
    promoteUserToAdmin,
    deleteUserAccount,
    products,
    fetchProducts,
    createProduct,
    deleteProduct,
    fetchAdminOrdersList,
    updateAdminOrderStatus
  } = useShop();

  const [activeTab, setActiveTab] = useState('stats'); // 'stats' | 'products' | 'users' | 'orders'
  const [productForm, setProductForm] = useState({
    title: '',
    description: '',
    mainImg: '',
    category: '',
    gender: 'Unisex',
    price: '',
    discount: '',
    sizes: ''
  });
  const [submittingProduct, setSubmittingProduct] = useState(false);

  // Authenticate admin access
  useEffect(() => {
    if (!currentUser || !currentUser.isAdmin) {
      alert('Access Denied. Admins only.');
      navigate('/');
    } else {
      fetchAdminDashboard();
      fetchAdminUsersList();
      fetchProducts();
      fetchAdminOrdersList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  const handleProductInputChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    if (!productForm.title || !productForm.price || !productForm.mainImg || !productForm.category) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmittingProduct(true);
    const parsedSizes = productForm.sizes
      ? productForm.sizes.split(',').map((s) => s.trim())
      : ['M'];

    const result = await createProduct({
      title: productForm.title,
      description: productForm.description,
      mainImg: productForm.mainImg,
      category: productForm.category,
      gender: productForm.gender,
      price: parseFloat(productForm.price),
      discount: parseFloat(productForm.discount) || 0,
      sizes: parsedSizes
    });
    setSubmittingProduct(false);

    if (result.success) {
      alert('Product created successfully!');
      setProductForm({
        title: '',
        description: '',
        mainImg: '',
        category: '',
        gender: 'Unisex',
        price: '',
        discount: '',
        sizes: ''
      });
      // refresh dashboard
      fetchAdminDashboard();
    } else {
      alert(result.error || 'Failed to create product.');
    }
  };

  const handleDeleteProductClick = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const success = await deleteProduct(productId);
    if (success) {
      alert('Product deleted successfully!');
      fetchAdminDashboard();
    } else {
      alert('Failed to delete product.');
    }
  };

  const handlePromoteClick = async (userId) => {
    if (!window.confirm('Promote this user to Administrator?')) return;
    const success = await promoteUserToAdmin(userId);
    if (success) {
      alert('User promoted successfully!');
    } else {
      alert('Failed to promote user.');
    }
  };

  const handleDeleteUserClick = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    const success = await deleteUserAccount(userId);
    if (success) {
      alert('User account deleted.');
    } else {
      alert('Failed to delete user.');
    }
  };

  if (!currentUser || !currentUser.isAdmin) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-secondary)' }}>
        Loading Admin Credentials...
      </div>
    );
  }

  return (
    <main className="admin-layout animate-scale" style={{ marginTop: '20px', textAlign: 'left' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '24px' }}>Admin Dashboard</h1>

      {/* Admin tabs */}
      <div
        className="auth-tabs"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          maxWidth: '650px',
          marginBottom: '30px'
        }}
      >
        <button
          type="button"
          className={`auth-tab ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <LayoutDashboard size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Statistics
        </button>
        <button
          type="button"
          className={`auth-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ShoppingBag size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Manage Orders
        </button>
        <button
          type="button"
          className={`auth-tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <Package size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Manage Products
        </button>
        <button
          type="button"
          className={`auth-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <Users size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Manage Users
        </button>
      </div>

      {/* 1. Tab: Stats Panel */}
      {activeTab === 'stats' && (
        <section className="animate-fade">
          {loadingAdmin || !adminStats ? (
            <div>Loading statistics...</div>
          ) : (
            <div>
              {/* Metrics cards grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px',
                  marginBottom: '40px'
                }}
              >
                {[
                  { label: 'Total Revenue', value: `₹ ${adminStats.totalRevenue}`, icon: <DollarSign size={20} />, bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
                  { label: 'Total Orders', value: adminStats.totalOrders, icon: <ShoppingBag size={20} />, bg: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' },
                  { label: 'Active Users', value: adminStats.totalUsers, icon: <Users size={20} />, bg: 'linear-gradient(135deg, #2563eb 0%, #0d9488 100%)' },
                  { label: 'Inventory Items', value: adminStats.totalProducts, icon: <Package size={20} />, bg: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' }
                ].map((card, idx) => (
                  <div
                    key={idx}
                    className="admin-stats-card"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '20px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div
                      style={{
                        background: card.bg,
                        color: 'white',
                        width: '45px',
                        height: '45px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>{card.label}</span>
                      <strong style={{ fontSize: '20px', fontWeight: '800' }}>{card.value}</strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Orders Table */}
              <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Recent Order Logs</h2>
              <div
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backdropFilter: 'var(--glass-blur)'
                }}
              >
                {adminOrders.length === 0 ? (
                  <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-secondary)' }}>No orders registered on platform.</div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                      <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Order ID</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Recipient</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Product</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Qty</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Price</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Payment</th>
                        <th style={{ padding: '14px 20px', textAlign: 'left' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminOrders.map((o) => (
                        <tr key={o.id || o._id} className="admin-table-row" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.03)' }}>
                          <td style={{ padding: '14px 20px', fontWeight: '600' }}>{(o.id || o._id).slice(-6)}</td>
                          <td style={{ padding: '14px 20px' }}>
                            <div>{o.name}</div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{o.email}</div>
                          </td>
                          <td style={{ padding: '14px 20px' }}>{o.title}</td>
                          <td style={{ padding: '14px 20px' }}>{o.quantity}</td>
                          <td style={{ padding: '14px 20px', fontWeight: '700' }}>₹ {Math.round(o.price * o.quantity)}</td>
                          <td style={{ padding: '14px 20px' }}>{o.paymentMethod}</td>
                          <td style={{ padding: '14px 20px' }}>
                             <span
                               className={`status-pill ${
                                 (o.orderStatus || o.status || '').toLowerCase().trim() === 'shipped' ? 'status-shipped' :
                                 (o.orderStatus || o.status || '').toLowerCase().trim() === 'delivered' ? 'status-delivered' :
                                 (o.orderStatus || o.status || '').toLowerCase().trim() === 'cancelled' ? 'status-cancelled' :
                                 'status-placed'
                               }`}
                               style={{ fontSize: '10px', padding: '3px 8px' }}
                             >
                               {o.orderStatus || o.status}
                             </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 2. Tab: Manage Products Panel */}
      {activeTab === 'products' && (
        <section className="animate-fade" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
          {/* Add Product Form */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>
              <PlusCircle size={18} style={{ marginRight: '6px', verticalAlign: 'middle', color: 'var(--accent-color)' }} /> Add Catalog Product
            </h2>

            <form onSubmit={handleAddProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Product Title</label>
                <input
                  type="text"
                  name="title"
                  value={productForm.title}
                  onChange={handleProductInputChange}
                  required
                  placeholder="E.g. Sony WH-1000XM5"
                  style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>

              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Description</label>
                <textarea
                  name="description"
                  value={productForm.description}
                  onChange={handleProductInputChange}
                  required
                  placeholder="Describe your product specifications here..."
                  style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)', height: '70px', resize: 'none' }}
                />
              </div>

              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Image URL</label>
                <input
                  type="text"
                  name="mainImg"
                  value={productForm.mainImg}
                  onChange={handleProductInputChange}
                  required
                  placeholder="https://images.unsplash.com/photo-..."
                  style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Category</label>
                  <select
                    name="category"
                    value={productForm.category}
                    onChange={handleProductInputChange}
                    required
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  >
                    <option value="">Select Category</option>
                    <option value="mobiles">Mobiles</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Sports-Equipment">Sports Equipments</option>
                  </select>
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Gender Fit</label>
                  <select
                    name="gender"
                    value={productForm.gender}
                    onChange={handleProductInputChange}
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  >
                    <option value="Unisex">Unisex</option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={productForm.price}
                    onChange={handleProductInputChange}
                    required
                    placeholder="E.g., 9999"
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Discount (%)</label>
                  <input
                    type="number"
                    name="discount"
                    value={productForm.discount}
                    onChange={handleProductInputChange}
                    placeholder="E.g., 10"
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Sizes / Variants (comma-separated)</label>
                <input
                  type="text"
                  name="sizes"
                  value={productForm.sizes}
                  onChange={handleProductInputChange}
                  placeholder="E.g. S, M, L or 128GB, 256GB"
                  style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>

              <button
                type="submit"
                disabled={submittingProduct}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', marginTop: '10px' }}
              >
                {submittingProduct ? 'Creating Product...' : 'Add Product'}
              </button>
            </form>
          </div>

          {/* Active Inventory list */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)',
              height: '560px',
              overflowY: 'auto'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>
              Active Inventory ({products.length})
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.map((p) => (
                <div
                  key={p.id || p._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px',
                    borderRadius: '12px',
                    border: '1px solid var(--border-color)',
                    background: 'rgba(255,255,255,0.01)'
                  }}
                >
                  <img
                    src={p.mainImg}
                    alt={p.title}
                    style={{ width: '45px', height: '45px', borderRadius: '8px', objectFit: 'cover', background: '#111' }}
                  />
                  <div style={{ flexGrow: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '13px', fontWeight: '700', margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.title}
                    </h4>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Price: ₹ {p.price} | {p.category}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteProductClick(p.id || p._id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '8px'
                    }}
                    title="Delete product"
                  >
                    <Trash2 size={16} style={{ color: 'var(--danger-color)' }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Tab: Manage Users Panel */}
      {activeTab === 'users' && (
        <section className="animate-fade">
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>
              Registered User Accounts ({adminUsers.length})
            </h2>

            {adminUsers.length === 0 ? (
              <div>No registered users found.</div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '20px'
                }}
              >
                {adminUsers.map((user) => {
                  const isUserAdmin = user.isAdmin || user.usertype === 'Admin' || user.role === 'admin';
                  return (
                    <div
                      key={user._id}
                      style={{
                        border: '1px solid var(--border-color)',
                        borderRadius: '16px',
                        padding: '16px',
                        background: 'rgba(255,255,255,0.01)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div
                          style={{
                            width: '45px',
                            height: '45px',
                            borderRadius: '50%',
                            background: isUserAdmin ? 'var(--gold-gradient)' : 'var(--primary-gradient)',
                            color: 'white',
                            fontWeight: '800',
                            fontSize: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {user.username ? user.username[0].toUpperCase() : 'U'}
                        </div>

                        <div>
                          <h3 style={{ fontSize: '15px', fontWeight: '700', margin: '0 0 2px' }}>{user.username}</h3>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.email}</span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          borderTop: '1px solid rgba(255,255,255,0.04)',
                          paddingTop: '10px',
                          marginTop: '4px'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '600',
                            color: isUserAdmin ? '#fbbf24' : 'var(--text-muted)'
                          }}
                        >
                          Role: {user.usertype}
                        </span>

                        <div style={{ display: 'flex', gap: '6px' }}>
                          {!isUserAdmin && (
                            <button
                              onClick={() => handlePromoteClick(user._id)}
                              className="btn btn-secondary"
                              style={{ padding: '6px 10px', borderRadius: '6px', fontSize: '11px' }}
                              title="Promote to Admin"
                            >
                              <ShieldCheck size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Promote
                            </button>
                          )}

                          {/* Avoid deleting yourself */}
                          {currentUser.id !== user._id && (
                            <button
                              onClick={() => handleDeleteUserClick(user._id)}
                              className="btn btn-secondary"
                              style={{
                                padding: '6px 10px',
                                borderRadius: '6px',
                                fontSize: '11px',
                                color: 'var(--danger-color)',
                                borderColor: 'rgba(239, 68, 68, 0.15)'
                              }}
                              title="Delete user"
                            >
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Tab: Manage Orders Panel */}
      {activeTab === 'orders' && (
        <section className="animate-fade">
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>
              All Customer Orders ({allAdminOrders.length})
            </h2>

            <div style={{ overflowX: 'auto' }}>
              {allAdminOrders.length === 0 ? (
                <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No customer orders have been logged yet.
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Order ID</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Recipient Details</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Product Details</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Size & Qty</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Total Price</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Payment</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Status Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allAdminOrders.map((o) => {
                      const unitPrice = o.price - o.price * ((o.discount || 0) / 100);
                      return (
                        <tr key={o.id || o._id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.03)' }} className="admin-table-row">
                          <td style={{ padding: '14px 16px', fontWeight: '600' }}>{(o.id || o._id).slice(-8)}</td>
                          <td style={{ padding: '14px 16px' }}>
                            <div style={{ fontWeight: '600' }}>{o.name}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{o.email}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{o.address} (PIN: {o.pincode})</div>
                          </td>
                          <td style={{ padding: '14px 16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <img src={o.mainImg} alt={o.title} style={{ width: '35px', height: '35px', borderRadius: '6px', objectFit: 'cover', background: '#111' }} />
                              <span style={{ fontWeight: '500' }}>{o.title}</span>
                            </div>
                          </td>
                          <td style={{ padding: '14px 16px' }}>
                            <div>Size: <strong>{o.size}</strong></div>
                            <div>Qty: <strong>{o.quantity}</strong></div>
                          </td>
                          <td style={{ padding: '14px 16px', fontWeight: '700' }}>₹ {Math.round(unitPrice * o.quantity)}</td>
                          <td style={{ padding: '14px 16px' }}>{o.paymentMethod}</td>
                          <td style={{ padding: '14px 16px' }}>
                            <select
                              value={o.orderStatus || o.status}
                              onChange={async (e) => {
                                const success = await updateAdminOrderStatus(o.id || o._id, e.target.value);
                                if (success) {
                                  alert('Order status updated successfully.');
                                } else {
                                  alert('Failed to update order status.');
                                }
                              }}
                              style={{
                                padding: '6px 12px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)',
                                background: 'var(--bg-input)',
                                color: 'var(--text-primary)',
                                fontWeight: '600',
                                outline: 'none',
                                cursor: 'pointer'
                              }}
                            >
                              <option value="order placed">order placed</option>
                              <option value="shipped">shipped</option>
                              <option value="delivered">delivered</option>
                              <option value="cancelled">cancelled</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default AdminPage;
