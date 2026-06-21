import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const { products, fetchProducts, setSelectedCategories, setSelectedGenders } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    // Initial load for featured items
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCategoryClick = (catName) => {
    setSelectedCategories([catName]);
    setSelectedGenders([]);
    navigate('/catalog');
  };

  const categories = [
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=80' },
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&auto=format&fit=crop&q=80' },
    { name: 'mobiles', displayName: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80' },
    { name: 'Groceries', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop&q=80' },
    { name: 'Sports-Equipment', displayName: 'Sports Equipments', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&auto=format&fit=crop&q=80' }
  ];

  // Get top discounted products as featured items
  const featuredProducts = [...products]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 3);

  return (
    <main className="landing-view animate-scale">
      {/* Dynamic Hero Banner */}
      <div className="hero-banner" style={{ minHeight: '380px', display: 'flex', alignItems: 'center' }}>
        <div className="banner-content" style={{ zIndex: 2 }}>
          <span className="hero-badge">
            <Sparkles size={12} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
            Limited Offer - 50% Off
          </span>
          <h1 className="hero-title" style={{ color: 'white', textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
            Super E-Commerce Deals
          </h1>
          <p className="hero-subtitle" style={{ color: 'rgba(255,255,255,0.8)', textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
            Curated high-quality electronics, fashion, mobile devices, and groceries.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setSelectedCategories([]);
              setSelectedGenders([]);
              navigate('/catalog');
            }}
            style={{ padding: '14px 28px', fontSize: '15px' }}
          >
            Explore Catalog <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Shop By Categories */}
      <section className="landing-categories" style={{ marginTop: '50px' }}>
        <h2 className="landing-sec-title" style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', textAlign: 'left' }}>
          Shop by Categories
        </h2>
        <div
          className="categories-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '24px',
            marginBottom: '50px'
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => handleCategoryClick(cat.name)}
              style={{
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'var(--transition-smooth)'
              }}
            >
              <div
                className="category-img-circle"
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto 12px',
                  border: '3px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.displayName || cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-smooth)' }}
                />
              </div>
              <span
                className="category-card-label"
                style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '15px' }}
              >
                {cat.displayName || cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="featured-section" style={{ marginTop: '40px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px'
            }}
          >
            <h2 className="landing-sec-title" style={{ fontSize: '24px', fontWeight: '700', margin: 0, textAlign: 'left' }}>
              Trending Offers & Discounts
            </h2>
            <button
              onClick={() => {
                setSelectedCategories([]);
                setSelectedGenders([]);
                navigate('/catalog');
              }}
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', padding: 0 }}
            >
              View All Products <ArrowRight size={14} />
            </button>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id || product._id} product={product} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default LandingPage;
