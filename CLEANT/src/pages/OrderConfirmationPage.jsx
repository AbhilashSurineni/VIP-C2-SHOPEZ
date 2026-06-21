import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ArrowRight, ClipboardList } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const OrderConfirmationPage = () => {
  const { orderConfirmation, shippingForm } = useShop();
  const navigate = useNavigate();

  if (!orderConfirmation) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px' }}>No Order Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>It looks like you haven't placed an order in this session.</p>
        <button className="btn btn-primary" style={{ margin: '0 auto' }} onClick={() => navigate('/catalog')}>
          Go to Catalog
        </button>
      </div>
    );
  }

  const handleReturnToCatalog = () => {
    navigate('/catalog');
  };

  const handleViewProfileHistory = () => {
    navigate('/profile');
  };

  const cgst = Math.round(orderConfirmation.pricing.tax / 2);
  const sgst = Math.round(orderConfirmation.pricing.tax / 2);

  return (
    <main className="animate-success confirmation-container" style={{ maxWidth: '680px', margin: '40px auto 80px', textAlign: 'center' }}>
      <div className="success-header" style={{ marginBottom: '30px' }}>
        <div
          className="success-badge"
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.1)',
            color: 'var(--success-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            border: '2px solid rgba(16, 185, 129, 0.3)'
          }}
        >
          <CheckCircle2 size={40} />
        </div>
        <h1 className="success-title" style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Order Placed Successfully!</h1>
        <p className="success-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          Your transaction has been finalized in MongoDB. Logistics dispatch is processing.
        </p>
      </div>

      <section
        className="order-receipt-card"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '24px',
          padding: '30px',
          backdropFilter: 'var(--glass-blur)',
          textAlign: 'left',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div
          className="receipt-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            paddingBottom: '16px',
            marginBottom: '20px'
          }}
        >
          <div className="receipt-id-box">
            <span className="receipt-id-label" style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Logistics Order ID</span>
            <span className="receipt-id-value" style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>{orderConfirmation.id || orderConfirmation._id}</span>
          </div>
          <span
            className="receipt-status-badge animate-pulse"
            style={{
              alignSelf: 'center',
              background: 'rgba(99, 102, 241, 0.1)',
              color: 'var(--accent-color)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              padding: '6px 14px',
              borderRadius: '30px',
              fontSize: '12px',
              fontWeight: '700',
              textTransform: 'uppercase'
            }}
          >
            {orderConfirmation.status}
          </span>
        </div>

        <div className="receipt-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '24px' }}>
          <div>
            <h3 className="receipt-section-title" style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>Purchased Items</h3>
            <div className="receipt-item-details" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {orderConfirmation.items.map((item, index) => (
                <div key={index} className="receipt-item-row" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img src={item.image} alt={item.name} className="receipt-item-img" style={{ width: '45px', height: '45px', borderRadius: '8px', objectFit: 'cover', background: '#111' }} />
                  <div>
                    <h4 className="receipt-item-name" style={{ fontSize: '13px', fontWeight: '600', margin: '0 0 2px' }}>{item.name}</h4>
                    <div className="receipt-item-price" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {item.quantity}x ₹ {item.finalPrice}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="receipt-section-title" style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>Delivery Details</h3>
            <div className="receipt-address" style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '4px' }}>Estimated Delivery:</div>
              <div style={{ marginBottom: '12px', color: 'var(--success-color)', fontWeight: '700' }}>{orderConfirmation.estimatedDelivery}</div>
              
              <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Recipient Address:</div>
              <div>{shippingForm.fullName}</div>
              {orderConfirmation.shippingAddress.mobile && <div>Mob: {orderConfirmation.shippingAddress.mobile}</div>}
              <div style={{ marginTop: '2px', wordBreak: 'break-word' }}>{orderConfirmation.shippingAddress.street}</div>
            </div>
          </div>
        </div>

        <div className="receipt-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', borderTop: '1px dashed rgba(255, 255, 255, 0.08)', paddingTop: '20px', marginBottom: '24px' }}>
          <div>
            <h3 className="receipt-section-title" style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '10px' }}>Secure Settlement</h3>
            <div className="receipt-payment" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-primary)' }}>
              <Lock size={14} style={{ color: 'var(--success-color)' }} />
              <span>Authorized via {orderConfirmation.paymentMethod}</span>
            </div>
          </div>

          <div>
            <h3 className="receipt-section-title" style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '10px' }}>Specific Requests</h3>
            <div className="receipt-requirements" style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              {orderConfirmation.specificRequirements}
            </div>
          </div>
        </div>

        <div className="receipt-footer-pricing" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
          <div className="receipt-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Subtotal</span>
            <span>₹ {orderConfirmation.pricing.subtotal}</span>
          </div>
          <div className="receipt-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>CGST (9%)</span>
            <span>₹ {cgst}</span>
          </div>
          <div className="receipt-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>SGST (9%)</span>
            <span>₹ {sgst}</span>
          </div>
          <div className="receipt-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Delivery Charges</span>
            <span>{orderConfirmation.pricing.shipping === 0 ? 'FREE' : `+ ₹ ${orderConfirmation.pricing.shipping}`}</span>
          </div>
          <div
            className="receipt-row total"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: '800',
              fontSize: '18px',
              color: 'var(--text-primary)',
              borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
              paddingTop: '12px',
              marginTop: '4px'
            }}
          >
            <span>Total Amount Paid</span>
            <span>₹ {orderConfirmation.pricing.total}</span>
          </div>
        </div>
      </section>

      <div className="btn-center-row" style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '30px' }}>
        <button className="btn btn-secondary" onClick={handleReturnToCatalog} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          Back to Catalog <ArrowRight size={16} />
        </button>
        <button className="btn btn-primary" onClick={handleViewProfileHistory} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          View Orders History <ClipboardList size={16} />
        </button>
      </div>
    </main>
  );
};

export default OrderConfirmationPage;
