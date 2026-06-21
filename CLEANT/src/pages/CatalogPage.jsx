import { useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const CatalogPage = () => {
  const {
    products,
    loading,
    apiError,
    sortBy,
    setSortBy,
    selectedCategories,
    setSelectedCategories,
    selectedGenders,
    setSelectedGenders,
    fetchProducts
  } = useShop();

  // Refetch when filters or sorts change
  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories, selectedGenders, sortBy]);

  const handleCategoryToggle = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleGenderToggle = (gender) => {
    if (selectedGenders.includes(gender)) {
      setSelectedGenders(selectedGenders.filter((g) => g !== gender));
    } else {
      setSelectedGenders([...selectedGenders, gender]);
    }
  };

  const categoriesList = ['mobiles', 'Electronics', 'Sports-Equipment', 'Fashion', 'Groceries'];
  const gendersList = ['Men', 'Women', 'Unisex'];

  return (
    <main className="catalog-layout animate-scale" style={{ display: 'flex', gap: '30px', marginTop: '10px' }}>
      {/* Sidebar Filters */}
      <aside
        className="filters-sidebar"
        style={{
          width: '260px',
          flexShrink: 0,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '24px',
          padding: '24px',
          backdropFilter: 'var(--glass-blur)',
          height: 'fit-content'
        }}
      >
        <h2 className="sidebar-title" style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '12px', marginBottom: '20px', textAlign: 'left' }}>
          Filters
        </h2>

        {/* Sort Group */}
        <div className="filter-group" style={{ marginBottom: '24px', textAlign: 'left' }}>
          <h3 className="filter-subtitle" style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Sort By
          </h3>
          <div className="filter-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'Popular', value: 'Popular' },
              { label: 'Price: Low to High', value: 'priceLowHigh' },
              { label: 'Price: High to Low', value: 'priceHighLow' },
              { label: 'Discount Offered', value: 'Discount' }
            ].map((option) => (
              <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input
                  type="radio"
                  name="sortBy"
                  value={option.value}
                  checked={sortBy === option.value}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ accentColor: 'var(--accent-color)' }}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Categories Group */}
        <div className="filter-group" style={{ marginBottom: '24px', textAlign: 'left' }}>
          <h3 className="filter-subtitle" style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Categories
          </h3>
          <div className="filter-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {categoriesList.map((cat) => (
              <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryToggle(cat)}
                  style={{ accentColor: 'var(--accent-color)' }}
                />
                <span>{cat === 'Sports-Equipment' ? 'Sports Equipments' : cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender Group */}
        <div className="filter-group" style={{ textAlign: 'left' }}>
          <h3 className="filter-subtitle" style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Gender
          </h3>
          <div className="filter-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {gendersList.map((gen) => (
              <label key={gen} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input
                  type="checkbox"
                  checked={selectedGenders.includes(gen)}
                  onChange={() => handleGenderToggle(gen)}
                  style={{ accentColor: 'var(--accent-color)' }}
                />
                <span>{gen}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Product Catalog Display */}
      <section className="products-section" style={{ flexGrow: 1 }}>
        <h1 className="products-main-title" style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px', textAlign: 'left' }}>
          All Products ({products.length})
        </h1>

        {apiError && (
          <div className="auth-alert auth-alert-error" style={{ textAlign: 'center', margin: '20px 0' }}>
            {apiError}
          </div>
        )}

        {loading ? (
          <div className="catalog-loading" style={{ textAlign: 'center', padding: '60px 0', fontSize: '16px', color: 'var(--text-secondary)' }}>
            Loading catalog items...
          </div>
        ) : products.length === 0 ? (
          <div className="catalog-empty" style={{ textAlign: 'center', padding: '80px 0', fontSize: '16px', color: 'var(--text-secondary)' }}>
            No products match the selected filter criteria.
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id || product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default CatalogPage;
