import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, CreditCard, Laptop, Landmark, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    cart,
    shippingForm,
    setShippingForm,
    paymentMethod,
    setPaymentMethod,
    specificRequirements,
    setSpecificRequirements,
    placeOrder,
    getCartTotals
  } = useShop();

  const [upiId, setUpiId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Retrieve direct purchase parameters if passed
  const directProduct = location.state?.directProduct || null;
  const directSize = location.state?.directSize || 'M';
  const directQuantity = location.state?.directQuantity || 1;

  // Invoice calculations
  let subtotal;
  let itemsToDisplay;

  if (directProduct) {
    const finalUnitPrice = Math.round(directProduct.price - directProduct.price * ((directProduct.discount || 0) / 100));
    subtotal = finalUnitPrice * directQuantity;
    itemsToDisplay = [{
      product: directProduct,
      quantity: directQuantity,
      size: directSize
    }];
  } else {
    const totals = getCartTotals();
    subtotal = totals.finalPrice;
    itemsToDisplay = cart;
  }

  const cgst = Math.round(subtotal * 0.09);
  const sgst = Math.round(subtotal * 0.09);
  const tax = cgst + sgst;
  const delivery = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const totalAmount = subtotal + tax + delivery;

  const handleInputChange = (e) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handlePlaceOrderSubmit = async (e) => {
    e.preventDefault();
    if (!shippingForm.street || !shippingForm.city || !shippingForm.state || !shippingForm.pincode || !shippingForm.mobile) {
      alert('Please fill out all required shipping fields.');
      return;
    }

    const pinRegex = /^[1-9][0-9]{5}$/;
    if (!pinRegex.test(shippingForm.pincode)) {
      alert('Please enter a valid 6-digit Indian Pin Code.');
      return;
    }

    const mobileRegex = /^[6-9][0-9]{9}$/;
    if (!mobileRegex.test(shippingForm.mobile)) {
      alert('Please enter a valid 10-digit Indian Mobile Number.');
      return;
    }

    if (paymentMethod === 'UPI' && !upiId) {
      alert('Please specify a valid UPI ID.');
      return;
    }

    setSubmitting(true);
    const result = await placeOrder(directProduct, directSize);
    setSubmitting(false);

    if (result.success) {
      navigate('/confirmation');
    } else {
      alert(result.error || 'Failed to submit order. Please verify connectivity.');
    }
  };

  return (
    <main className="checkout-layout animate-fade" style={{ marginTop: '20px' }}>
      <div style={{ marginBottom: '24px', textAlign: 'left' }}>
        <button
          className="btn btn-secondary"
          onClick={() => (directProduct ? navigate(`/product/${directProduct.id || directProduct._id}`) : navigate('/cart'))}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '13px' }}
        >
          <ArrowLeft size={16} /> {directProduct ? 'Cancel Direct Purchase' : 'Back to Cart'}
        </button>
      </div>

      <h1 className="success-title" style={{ textAlign: 'left', marginBottom: '30px', fontSize: '28px', fontWeight: '800' }}>
        Shipping & Payment
      </h1>

      <div
        className="checkout-container"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '30px'
        }}
      >
        {/* Left Side: Form */}
        <section
          className="checkout-card"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '24px',
            padding: '24px',
            backdropFilter: 'var(--glass-blur)',
            textAlign: 'left'
          }}
        >
          <form onSubmit={handlePlaceOrderSubmit}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '12px', marginBottom: '20px' }}>
              1. Delivery Logistics
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="fullName" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  id="fullName"
                  value={shippingForm.fullName}
                  onChange={handleInputChange}
                  required
                  placeholder="Arjun Kumar"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="email" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={shippingForm.email}
                  onChange={handleInputChange}
                  required
                  placeholder="arjun@example.com"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
              <label htmlFor="street" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Street Address</label>
              <input
                type="text"
                name="street"
                id="street"
                value={shippingForm.street}
                onChange={handleInputChange}
                required
                placeholder="456 Market Road, Suite B"
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="city" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>City</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  value={shippingForm.city}
                  onChange={handleInputChange}
                  required
                  placeholder="Mumbai"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="state" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>State</label>
                <input
                  type="text"
                  name="state"
                  id="state"
                  value={shippingForm.state}
                  onChange={handleInputChange}
                  required
                  placeholder="Maharashtra"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="pincode" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Pin Code (Indian)</label>
                <input
                  type="text"
                  name="pincode"
                  id="pincode"
                  value={shippingForm.pincode}
                  onChange={handleInputChange}
                  required
                  placeholder="400001"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="mobile" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Mobile Number</label>
                <input
                  type="text"
                  name="mobile"
                  id="mobile"
                  value={shippingForm.mobile}
                  onChange={handleInputChange}
                  required
                  placeholder="9876543210"
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '12px', marginBottom: '20px', marginTop: '30px' }}>
              2. Secure Settlement
            </h2>
            <div
              className="payment-picker"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '12px',
                marginBottom: '20px'
              }}
            >
              {[
                { label: 'UPI (GPay/PhonePe)', value: 'UPI', icon: <Landmark size={16} /> },
                { label: 'Credit/Debit Card', value: 'Card', icon: <CreditCard size={16} /> },
                { label: 'Net Banking', value: 'NetBanking', icon: <Laptop size={16} /> },
                { label: 'Cash on Delivery', value: 'COD', icon: <Truck size={16} /> }
              ].map((pay) => (
                <div
                  key={pay.value}
                  className={`payment-option ${paymentMethod === pay.value ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(pay.value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '16px',
                    borderRadius: '12px',
                    border: `1px solid ${paymentMethod === pay.value ? 'var(--accent-color)' : 'var(--border-color)'}`,
                    background: paymentMethod === pay.value ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255,255,255,0.01)',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <span style={{ color: paymentMethod === pay.value ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
                    {pay.icon}
                  </span>
                  <span>{pay.label}</span>
                </div>
              ))}
            </div>

            {paymentMethod === 'UPI' && (
              <div
                className="animate-fade"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px'
                }}
              >
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '500' }}>Enter UPI ID / VPA</label>
                  <input
                    type="text"
                    placeholder="username@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    required
                    style={{
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            )}

            <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '12px', marginBottom: '20px', marginTop: '30px' }}>
              3. Specific Requirements
            </h2>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
              <label htmlFor="requirements" style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)' }}>Special Requests</label>
              <textarea
                id="requirements"
                value={specificRequirements}
                onChange={(e) => setSpecificRequirements(e.target.value)}
                placeholder="E.g. call before delivery, gift wrap..."
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  height: '80px',
                  resize: 'none',
                  outline: 'none'
                }}
              />
            </div>

            <div
              className="security-box"
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                background: 'rgba(16, 185, 129, 0.05)',
                border: '1px solid rgba(16, 185, 129, 0.15)',
                padding: '16px',
                borderRadius: '16px',
                marginTop: '24px'
              }}
            >
              <ShieldCheck size={24} style={{ color: 'var(--success-color)' }} />
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '700', margin: '0 0 2px', color: 'var(--success-color)' }}>
                  100% Encrypted Transactions
                </h4>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: 0 }}>
                  GST computations and secure logistics dispatch processes are validated locally via Express Mongoose controllers.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
              style={{ width: '100%', padding: '16px', fontSize: '16px', fontWeight: '700', marginTop: '24px' }}
            >
              {submitting ? 'Placing Order...' : 'Confirm & Place Order'}
            </button>
          </form>
        </section>

        {/* Right Side: Invoice */}
        <aside className="checkout-sidebar">
          <div
            className="summary-card"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)',
              textAlign: 'left'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '10px' }}>
              Invoice Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '180px', overflowY: 'auto', marginBottom: '16px' }}>
              {itemsToDisplay.map((item, index) => {
                const p = item.product || {};
                const finalUnitPrice = Math.round(p.price - p.price * ((p.discount || 0) / 100));
                return (
                  <div key={index} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', background: '#111' }}>
                      <img src={p.mainImg || p.image} alt={p.title || p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: '600', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {p.title || p.name}
                      </h4>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {item.quantity}x ₹ {finalUnitPrice} | Size: {item.size}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>₹ {subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>CGST (9%)</span>
                <span>₹ {cgst}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>SGST (9%)</span>
                <span>₹ {sgst}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Delivery Charges</span>
                <span>{delivery === 0 ? 'FREE' : `+ ₹ ${delivery}`}</span>
              </div>
              <div
                style={{
                  borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
                  paddingTop: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: '700',
                  fontSize: '16px',
                  color: 'var(--text-primary)'
                }}
              >
                <span>Total Amount</span>
                <span>₹ {totalAmount}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default CheckoutPage;
