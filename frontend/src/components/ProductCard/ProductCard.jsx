import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '../StarRating/StarRating';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { addToWishlist, removeFromWishlist } from '../../services/api';
import toast from 'react-hot-toast';
import { useState } from 'react';

const ProductCard = ({ product, wishlistIds = [], onWishlistUpdate }) => {
  const { addItem } = useCart();
  const { user } = useAuth();
  const [inWishlist, setInWishlist] = useState(wishlistIds.includes(product._id));
  const [addingCart, setAddingCart] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to add to cart'); return; }
    setAddingCart(true);
    try {
      await addItem(product._id, 1);
      toast.success('Added to cart!');
    } catch { toast.error('Failed to add to cart'); }
    finally { setAddingCart(false); }
  };

  const toggleWishlist = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login'); return; }
    try {
      if (inWishlist) { await removeFromWishlist(product._id); setInWishlist(false); toast.success('Removed from wishlist'); }
      else { await addToWishlist(product._id); setInWishlist(true); toast.success('Added to wishlist!'); }
      if (onWishlistUpdate) onWishlistUpdate();
    } catch { toast.error('Error'); }
  };

  const discountPct = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount || 0;

  return (
    <Link to={`/product/${product._id}`} className="card block group relative overflow-hidden border border-transparent hover:border-primary/20">
      {/* Discount badge */}
      {discountPct > 0 && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg z-10">
          -{discountPct}%
        </span>
      )}

      {/* Wishlist */}
      <button onClick={toggleWishlist}
        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-transform border border-gray-100">
        {inWishlist ? <FaHeart className="text-red-500 text-sm" /> : <FiHeart className="text-gray-400 text-sm" />}
      </button>

      {/* Image */}
      <div className="bg-gray-50 h-48 flex items-center justify-center p-3 rounded-t-xl overflow-hidden">
        <img src={product.image} alt={product.name}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500"
          onError={(e) => e.target.src = 'https://via.placeholder.com/300x300?text=Product'}
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-primary font-semibold mb-1 uppercase tracking-wide">{product.brand}</p>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 leading-snug">{product.name}</h3>
        <StarRating rating={product.rating} numReviews={product.numReviews} />

        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-black text-gray-900">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-1 mb-3">
          {product.countInStock > 0
            ? <span className="text-xs text-green-600 font-medium">✓ In Stock</span>
            : <span className="text-xs text-red-500 font-medium">Out of Stock</span>
          }
          {discountPct > 0 && <span className="text-xs text-green-600 font-medium">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>}
        </div>

        <button onClick={handleAddToCart}
          disabled={addingCart || product.countInStock === 0}
          className="w-full btn-primary text-sm py-2 flex items-center justify-center gap-1.5 disabled:opacity-50">
          <FiShoppingCart className="text-sm" />
          {addingCart ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
