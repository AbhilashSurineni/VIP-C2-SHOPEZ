import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, Star, ChevronRight, ShoppingCart, CreditCard } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, currentUser } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Carousel and size picker configurations
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  // Fetch product data on load
  useEffect(() => {
    setTimeout(() => {
      setLoading(true);
    }, 0);
    fetch(`http://localhost:8000/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Product not found.');
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setActiveImage(data.mainImg);
        if (data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-secondary)' }}>
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2 style={{ color: 'var(--danger-color)', marginBottom: '16px' }}>Error</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{error || 'Unable to retrieve product.'}</p>
        <button className="btn btn-secondary" style={{ margin: '0 auto' }} onClick={() => navigate('/catalog')}>
          Return to Catalog
        </button>
      </div>
    );
  }

  const finalPrice = Math.round(product.price - product.price * ((product.discount || 0) / 100));

  const handleAddToCart = async () => {
    if (!currentUser) {
      alert('Please log in to purchase products.');
      navigate('/auth');
      return;
    }
    const res = await addToCart(product.id || product._id, quantity, selectedSize);
    if (res.success) {
      alert('Added to cart successfully!');
    } else {
      alert(res.error || 'Failed to add item to cart.');
    }
  };

  const handleBuyNow = () => {
    if (!currentUser) {
      alert('Please log in to purchase products.');
      navigate('/auth');
      return;
    }
    // Navigate to checkout directly passing productId, size and quantity in URL state
    navigate('/checkout', {
      state: {
        directProduct: product,
        directSize: selectedSize,
        directQuantity: quantity
      }
    });
  };

  // Image carousel list
  const allImages = [product.mainImg, ...(product.carousel || [])].filter(Boolean);

  return (
    <main className="product-details-container animate-fade" style={{ marginTop: '20px' }}>
      {/* Breadcrumb Navigation */}
      <div
        className="breadcrumb"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          color: 'var(--text-secondary)',
          marginBottom: '30px',
          textAlign: 'left'
        }}
      >
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
        <ChevronRight size={12} />
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/catalog')}>Catalog</span>
        <ChevronRight size={12} />
        <span style={{ color: 'var(--text-muted)' }}>{product.title}</span>
      </div>

      <div
        className="details-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '50px'
        }}
      >
        {/* Left Side: Images Viewport */}
        <section className="details-images-column" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            className="main-image-frame"
            style={{
              width: '100%',
              height: '420px',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#111',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-md)',
              position: 'relative'
            }}
          >
            <img src={activeImage} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {product.discount > 0 && (
              <span className="discount-badge" style={{ top: '20px', left: '20px', fontSize: '14px', padding: '6px 12px' }}>
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Thumbnail row */}
          {allImages.length > 1 && (
            <div className="images-thumbnail-row" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
              {allImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: `2px solid ${activeImage === img ? 'var(--accent-color)' : 'var(--border-color)'}`,
                    transition: 'var(--transition-smooth)',
                    background: '#111'
                  }}
                >
                  <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right Side: Product Details info */}
        <section className="details-info-column" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <span
              className="category-badge"
              style={{ position: 'static', display: 'inline-block', marginBottom: '12px' }}
            >
              {product.category}
            </span>
            <h1 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>
              {product.title}
            </h1>
            
            {/* Rating summary */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(251, 191, 36, 0.15)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'var(--warning-color)'
                }}
              >
                <Star size={14} fill="currentColor" />
                <span>4.5</span>
              </div>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>(42 reviews)</span>
            </div>
          </div>

          <div
            className="pricing-box"
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-color)',
              borderRadius: '20px',
              padding: '20px',
              backdropFilter: 'var(--glass-blur)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '6px' }}>
              <span style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-primary)' }}>₹ {finalPrice}</span>
              {product.discount > 0 && (
                <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '18px' }}>
                  ₹ {product.price}
                </span>
              )}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Inclusive of all standard tax structures.</div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>{product.description}</p>

          {/* Sizes picker */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '10px' }}>Select Variant / Size</h3>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '10px',
                      border: `1px solid ${selectedSize === sz ? 'var(--accent-color)' : 'var(--border-color)'}`,
                      background: selectedSize === sz ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-input)',
                      color: selectedSize === sz ? 'var(--accent-color)' : 'var(--text-primary)',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '15px', fontWeight: '600' }}>Quantity:</span>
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
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ width: '36px', height: '36px' }}
              >
                -
              </button>
              <span className="qty-num" style={{ padding: '0 16px', fontSize: '15px', fontWeight: '600' }}>
                {quantity}
              </span>
              <button className="qty-btn" onClick={() => setQuantity(quantity + 1)} style={{ width: '36px', height: '36px' }}>
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
            <button
              onClick={handleAddToCart}
              className="btn btn-secondary"
              style={{ padding: '16px 20px', fontSize: '15px', borderRadius: '12px' }}
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="btn btn-primary"
              style={{ padding: '16px 20px', fontSize: '15px', borderRadius: '12px' }}
            >
              <CreditCard size={18} /> Buy Now
            </button>
          </div>

          {/* Logistics Trustbadges */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '20px',
              marginTop: '10px'
            }}
          >
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Truck size={20} style={{ color: 'var(--accent-color)' }} />
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '600', margin: 0 }}>Free Delivery</h4>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>On orders above ₹ 999</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <ShieldCheck size={20} style={{ color: 'var(--success-color)' }} />
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: '600', margin: 0 }}>Secure Payments</h4>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>Authorized via Express Server</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Product Reviews tabs */}
      <section className="product-reviews-tabs" style={{ marginTop: '60px', borderTop: '1px solid var(--border-color)', paddingTop: '40px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', textAlign: 'left', marginBottom: '24px' }}>
          Customer Reviews & Ratings
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[
            { user: 'Rohan Sharma', date: 'June 15, 2026', rating: 5, comment: 'Amazing build quality and battery life. Exceeded my expectations!' },
            { user: 'Sneha Patel', date: 'May 28, 2026', rating: 4, comment: 'Product is really good, delivery was fast. Safe packaging.' }
          ].map((rev, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.01)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: '600', margin: 0 }}>{rev.user}</h4>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.date}</span>
                </div>
                <div style={{ display: 'flex', gap: '2px', color: 'var(--warning-color)' }}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductDetailsPage;
