import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, ListOrdered } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProfilePage = () => {
  const { currentUser, orderHistory, loadingHistory, fetchOrderHistory, cancelOrder, logout } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
    } else {
      fetchOrderHistory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  const handleLogoutClick = () => {
    logout();
    navigate('/');
  };

  const handleCancelClick = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    const success = await cancelOrder(orderId);
    if (success) {
      alert('Order cancelled successfully!');
    } else {
      alert('Failed to cancel order.');
    }
  };

  return (
    <main className="profile-layout-split animate-scale" style={{ marginTop: '20px' }}>
      {currentUser && (
        <div
          className="profile-split-container"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.8fr 1.2fr',
            gap: '30px'
          }}
        >
          {/* Left Panel: User Profile info */}
          <aside className="profile-user-panel" style={{ height: 'fit-content' }}>
            <div
              className="profile-details-card"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '24px',
                padding: '30px',
                backdropFilter: 'var(--glass-blur)',
                textAlign: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div
                className="profile-avatar-large"
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'var(--primary-gradient)',
                  color: 'white',
                  fontSize: '32px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {currentUser.username ? currentUser.username[0].toUpperCase() : 'U'}
              </div>

              <h2 className="profile-username" style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>
                {currentUser.username}
              </h2>
              <p className="profile-email" style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '4px' }}>
                {currentUser.email}
              </p>
              <p className="profile-role" style={{ color: 'var(--accent-color)', fontSize: '13px', fontWeight: '600', marginBottom: '24px' }}>
                Role: {currentUser.usertype}
              </p>

              <button
                className="btn btn-secondary"
                onClick={handleLogoutClick}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  color: 'var(--danger-color)',
                  borderColor: 'rgba(239, 68, 68, 0.2)',
                  background: 'rgba(239, 68, 68, 0.02)'
                }}
              >
                <LogOut size={16} /> Logout Account
              </button>
            </div>
          </aside>

          {/* Right Panel: Transaction orders list */}
          <section
            className="profile-orders-panel"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <h2
              className="orders-panel-title"
              style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                paddingBottom: '12px',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Package size={18} style={{ color: 'var(--accent-color)' }} /> Order History ({orderHistory.length})
            </h2>

            {loadingHistory ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                Loading order records...
              </div>
            ) : orderHistory.length === 0 ? (
              <div
                className="orders-empty-box"
                style={{
                  textAlign: 'center',
                  padding: '60px 0',
                  color: 'var(--text-secondary)'
                }}
              >
                <ListOrdered size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
                <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '6px', color: 'var(--text-primary)' }}>No Orders Placed Yet</h3>
                <p style={{ fontSize: '13px', margin: 0 }}>Your transaction details will be logged here dynamically.</p>
              </div>
            ) : (
              <div className="orders-list" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {orderHistory.map((order) => {
                  const unitPrice = order.price - order.price * ((order.discount || 0) / 100);
                  const isCancelled = order.orderStatus === 'cancelled' || order.status === 'cancelled';
                  return (
                    <div
                      key={order.id || order._id}
                      className="order-history-card animate-fade"
                      style={{
                        border: '1px solid var(--border-color)',
                        borderRadius: '16px',
                        padding: '16px',
                        background: 'rgba(255, 255, 255, 0.01)',
                        display: 'flex',
                        gap: '16px',
                        textAlign: 'left'
                      }}
                    >
                      <div
                        style={{
                          width: '70px',
                          height: '70px',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          background: '#111',
                          flexShrink: 0
                        }}
                      >
                        <img src={order.mainImg} alt={order.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>

                      <div style={{ flexGrow: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
                          <div>
                            <h4 style={{ fontSize: '15px', fontWeight: '700', margin: '0 0 2px' }}>{order.title}</h4>
                            <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>
                              {order.description}
                            </p>
                          </div>
                          <span
                            className={`status-pill ${
                              (order.orderStatus || order.status || '').toLowerCase().trim() === 'shipped' ? 'status-shipped' :
                              (order.orderStatus || order.status || '').toLowerCase().trim() === 'delivered' ? 'status-delivered' :
                              (order.orderStatus || order.status || '').toLowerCase().trim() === 'cancelled' ? 'status-cancelled' :
                              'status-placed'
                            }`}
                          >
                            {order.orderStatus || order.status}
                          </span>
                        </div>

                        <div
                          className="order-meta-grid"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                            gap: '8px 16px',
                            fontSize: '12px',
                            color: 'var(--text-secondary)',
                            borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                            paddingTop: '8px',
                            marginBottom: '10px'
                          }}
                        >
                          <div>Size: <strong style={{ color: 'var(--text-primary)' }}>{order.size}</strong></div>
                          <div>Quantity: <strong style={{ color: 'var(--text-primary)' }}>{order.quantity}</strong></div>
                          <div>Paid: <strong style={{ color: 'var(--text-primary)' }}>₹ {Math.round(unitPrice * order.quantity)}</strong></div>
                          <div>Payment: <strong style={{ color: 'var(--text-primary)' }}>{order.paymentMethod}</strong></div>
                          <div style={{ gridColumn: 'span 2' }}>Address: <strong style={{ color: 'var(--text-primary)' }}>{order.address}</strong></div>
                          <div>Pincode: <strong style={{ color: 'var(--text-primary)' }}>{order.pincode}</strong></div>
                          <div>Ordered on: <strong style={{ color: 'var(--text-primary)' }}>{order.orderDate}</strong></div>
                        </div>

                        {!isCancelled && (
                          <button
                            onClick={() => handleCancelClick(order.id || order._id)}
                            className="btn btn-secondary"
                            style={{
                              padding: '6px 12px',
                              fontSize: '11px',
                              borderRadius: '6px',
                              color: 'var(--danger-color)',
                              borderColor: 'rgba(239, 68, 68, 0.15)',
                              background: 'rgba(239, 68, 68, 0.02)'
                            }}
                          >
                            Cancel Shipment
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
};

export default ProfilePage;
