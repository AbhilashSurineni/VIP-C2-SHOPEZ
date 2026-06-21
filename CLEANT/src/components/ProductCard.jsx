import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
  const { addToCart, currentUser } = useShop();
  const navigate = useNavigate();

  const finalPrice = Math.round(product.price - product.price * ((product.discount || 0) / 100));

  const handleAddToCartClick = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!currentUser) {
      alert('Please log in to purchase products.');
      navigate('/auth');
      return;
    }
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'M';
    const result = await addToCart(product.id || product._id, 1, defaultSize);
    if (result.success) {
      alert('Added to cart successfully!');
    } else {
      alert(result.error || 'Failed to add item to cart.');
    }
  };

  const handleBuyNowClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!currentUser) {
      alert('Please log in to purchase products.');
      navigate('/auth');
      return;
    }
    // Route to details page first so the user can select their size
    navigate(`/product/${product.id || product._id}`);
  };

  return (
    <article
      className="product-card"
      onClick={() => navigate(`/product/${product.id || product._id}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-img-wrapper">
        <img src={product.mainImg} alt={product.title} className="product-img" />
        {product.discount > 0 && <span className="discount-badge">{product.discount}% OFF</span>}
        <span className="category-badge">{product.category}</span>
      </div>

      <div className="product-content">
        <div className="product-header-row">
          <h3 className="product-name">{product.title}</h3>
        </div>
        
        <p className="product-desc">{product.description}</p>

        {product.sizes && product.sizes.length > 0 && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', textAlign: 'left' }}>
            Available Sizes: {product.sizes.join(', ')}
          </div>
        )}

        <div className="product-footer">
          <div className="price-container">
            {product.discount > 0 && <span className="original-price">₹ {product.price}</span>}
            <div className="final-price">₹ {finalPrice}</div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleAddToCartClick}
              className="btn btn-secondary"
              style={{ padding: '10px 14px', borderRadius: '10px' }}
              title="Add to Cart"
            >
              <ShoppingCart size={16} />
            </button>
            
            <button
              onClick={handleBuyNowClick}
              className="btn btn-primary"
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '13px' }}
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
