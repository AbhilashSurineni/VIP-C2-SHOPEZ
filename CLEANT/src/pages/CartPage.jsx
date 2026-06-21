import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const CartPage = () => {
  const { cart, addToCart, removeFromCart, getCartTotals } = useShop();
  const navigate = useNavigate();

  const handleUpdateQuantity = async (productId, currentQty, change, size) => {
    // If updating to 0 or less, delete the item
    if (currentQty + change <= 0) {
      await removeFromCart(productId);
    } else {
      await addToCart(productId, change, size);
    }
  };

  const totals = getCartTotals();

  return (
    <main className="cart-layout animate-scale" style={{ marginTop: '20px' }}>
      <div style={{ marginBottom: '24px', textAlign: 'left' }}>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/catalog')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '13px' }}
        >
          <ArrowLeft size={16} /> Back to Catalog
        </button>
      </div>

      <h1 className="success-title" style={{ textAlign: 'left', marginBottom: '30px', fontSize: '28px', fontWeight: '800' }}>
        Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
      </h1>

      {cart.length === 0 ? (
        <div
          className="cart-empty"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '24px',
            padding: '60px 20px',
            textAlign: 'center',
            backdropFilter: 'var(--glass-blur)'
          }}
        >
          <ShoppingBag size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>
            Browse our trending products and add items to your cart to begin.
          </p>
          <button className="btn btn-primary" style={{ margin: '0 auto' }} onClick={() => navigate('/catalog')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div
          className="cart-split-container"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '30px'
          }}
        >
          {/* Left Panel: Items List */}
          <section
            className="cart-items-panel"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '24px',
              padding: '24px',
              backdropFilter: 'var(--glass-blur)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            {cart.map((item) => {
              const p = item.product || {};
              const itemFinalPrice = Math.round(p.price - p.price * ((p.discount || 0) / 100));
              return (
                <div
                  key={item._id}
                  className="cart-item-row"
                  style={{
                    display: 'flex',
                    gap: '20px',
                    paddingBottom: '20px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', gap: '16px', flexGrow: 1, alignItems: 'center', textAlign: 'left' }}>
                    <div
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        background: '#111',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <img src={p.mainImg || p.image} alt={p.title || p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <h3 className="cart-item-title" style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>
                        {p.title || p.name}
                      </h3>
                      <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Size: {item.size}</p>
                      <div style={{ fontWeight: '700', fontSize: '15px', marginTop: '4px' }}>
                        ₹ {itemFinalPrice}
                        {p.discount > 0 && (
                          <span style={{ fontSize: '11px', color: 'var(--danger-color)', marginLeft: '6px', fontWeight: '500' }}>
                            ({p.discount}% OFF)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* Quantity controls */}
                    <div
                      className="qty-control"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        overflow: 'hidden'
                      }}
                    >
                      <button
                        className="qty-btn"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, -1, item.size)}
                        style={{ width: '28px', height: '28px' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="qty-num" style={{ padding: '0 8px', fontSize: '13px', fontWeight: '600' }}>
                        {item.quantity}
                      </span>
                      <button
                        className="qty-btn"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, 1, item.size)}
                        style={{ width: '28px', height: '28px' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div style={{ fontWeight: '700', fontSize: '16px', minWidth: '80px', textAlign: 'right' }}>
                      ₹ {itemFinalPrice * item.quantity}
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item._id || item.productId)}
                      className="remove-btn"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '6px'
                      }}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Right Panel: Invoice InvoiceSummary */}
          <aside className="price-details-panel">
            <div
              className="price-details-card"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '24px',
                padding: '24px',
                backdropFilter: 'var(--glass-blur)',
                textAlign: 'left'
              }}
            >
              <h2
                className="details-title"
                style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingBottom: '12px',
                  marginBottom: '16px'
                }}
              >
                Price Details
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Total MRP:</span>
                  <span>₹ {totals.totalMRP}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--danger-color)' }}>
                  <span>Discount on MRP:</span>
                  <span>- ₹ {totals.totalDiscount}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Delivery Charges:</span>
                  <span>{totals.delivery === 0 ? 'FREE' : `+ ₹ ${totals.delivery}`}</span>
                </div>

                <div
                  style={{
                    borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
                    margin: '10px 0',
                    paddingTop: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: '700',
                    fontSize: '18px',
                    color: 'var(--text-primary)'
                  }}
                >
                  <span>Final Price:</span>
                  <span>₹ {totals.finalPrice}</span>
                </div>
              </div>

              <button
                className="btn btn-primary"
                onClick={() => navigate('/checkout')}
                style={{ width: '100%', marginTop: '20px', padding: '14px' }}
              >
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
};

export default CartPage;
