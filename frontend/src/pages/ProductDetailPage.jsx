import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, createReview } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { addToWishlist, removeFromWishlist, getWishlist } from '../services/api';
import StarRating from '../components/StarRating/StarRating';
import { FiShoppingCart, FiHeart, FiTruck, FiShield } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [inWishlist, setInWishlist] = useState(false);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [addingCart, setAddingCart] = useState(false);

  useEffect(() => {
    setLoading(true);
    getProductById(id).then(({ data }) => { setProduct(data); setLoading(false); }).catch(() => { setLoading(false); navigate('/404'); });
    if (user) getWishlist().then(({ data }) => setInWishlist((data.products || []).some(p => (p._id || p) === id)));
  }, [id, user]);

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login to add to cart'); navigate('/login'); return; }
    setAddingCart(true);
    try { await addItem(product._id, qty); toast.success('Added to cart!'); }
    catch { toast.error('Failed to add to cart'); }
    finally { setAddingCart(false); }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    navigate('/cart');
  };

  const toggleWishlist = async () => {
    if (!user) { toast.error('Please login'); return; }
    try {
      if (inWishlist) { await removeFromWishlist(product._id); setInWishlist(false); toast.success('Removed from wishlist'); }
      else { await addToWishlist(product._id); setInWishlist(true); toast.success('Added to wishlist!'); }
    } catch { toast.error('Error'); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login'); return; }
    setSubmittingReview(true);
    try {
      await createReview(product._id, review);
      toast.success('Review submitted!');
      const { data } = await getProductById(id);
      setProduct(data);
      setReview({ rating: 5, comment: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setSubmittingReview(false); }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse"><div className="grid md:grid-cols-2 gap-8"><div className="bg-gray-200 h-96 rounded" /><div className="space-y-4"><div className="bg-gray-200 h-8 rounded" /><div className="bg-gray-200 h-4 rounded w-2/3" /></div></div></div>;
  if (!product) return null;

  const images = [product.image, ...(product.images || [])].filter(Boolean);
  const discountPct = product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-10 bg-white rounded-lg shadow-sm p-6 mb-8">
        {/* Images */}
        <div>
          <div className="bg-gray-50 rounded-lg p-4 mb-3 h-80 flex items-center justify-center">
            <img src={images[selectedImg]} alt={product.name}
              className="max-h-full max-w-full object-contain"
              onError={e => e.target.src = 'https://via.placeholder.com/400'} />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImg(i)}
                  className={`flex-shrink-0 w-16 h-16 border-2 rounded p-1 ${selectedImg === i ? 'border-amazon-orange' : 'border-gray-200'}`}>
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-blue-600 mb-1">{product.brand}</p>
          <h1 className="text-2xl font-medium text-gray-800 mb-3">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} numReviews={product.numReviews} size="lg" />
          </div>
          <hr className="mb-4" />
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            {discountPct > 0 && (
              <>
                <span className="text-gray-400 line-through text-lg">₹{product.originalPrice?.toLocaleString()}</span>
                <span className="text-green-600 font-semibold">({discountPct}% off)</span>
              </>
            )}
          </div>
          <p className={`text-sm font-semibold mb-4 ${product.countInStock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {product.countInStock > 0 ? `In Stock (${product.countInStock} available)` : 'Out of Stock'}
          </p>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">{product.description}</p>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-3 mb-4">
              <label className="text-sm font-medium">Qty:</label>
              <select value={qty} onChange={e => setQty(Number(e.target.value))}
                className="input-field w-20 text-sm">
                {[...Array(Math.min(product.countInStock, 10))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button onClick={handleAddToCart} disabled={addingCart || product.countInStock === 0}
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-60">
              <FiShoppingCart /> {addingCart ? 'Adding...' : 'Add to Cart'}
            </button>
            <button onClick={handleBuyNow} disabled={product.countInStock === 0}
              className="flex-1 btn-secondary flex items-center justify-center gap-2 py-3 disabled:opacity-60">
              Buy Now
            </button>
            <button onClick={toggleWishlist} className="p-3 border rounded-md hover:border-red-400">
              {inWishlist ? <FaHeart className="text-red-500 text-xl" /> : <FiHeart className="text-xl" />}
            </button>
          </div>

          <div className="border rounded-lg p-4 space-y-3 bg-gray-50">
            <div className="flex items-center gap-2 text-sm"><FiTruck className="text-green-600" /><span>FREE delivery for orders over ₹499</span></div>
            <div className="flex items-center gap-2 text-sm"><FiShield className="text-blue-600" /><span>Secure payment & 30-day easy returns</span></div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
          <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="text-5xl font-bold text-gray-800">{product.rating.toFixed(1)}</div>
            <div>
              <StarRating rating={product.rating} size="lg" />
              <p className="text-sm text-gray-500 mt-1">{product.numReviews} reviews</p>
            </div>
          </div>
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {product.reviews.length === 0 ? <p className="text-gray-500 text-sm">No reviews yet.</p> : product.reviews.map(r => (
              <div key={r._id} className="border-b pb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{r.name}</span>
                  <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                <StarRating rating={r.rating} />
                <p className="text-sm text-gray-600 mt-1">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold mb-4">Write a Review</h2>
          {user ? (
            <form onSubmit={submitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Rating</label>
                <select value={review.rating} onChange={e => setReview({ ...review, rating: Number(e.target.value) })} className="input-field">
                  {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Review</label>
                <textarea rows={4} value={review.comment} onChange={e => setReview({ ...review, comment: e.target.value })}
                  className="input-field resize-none" placeholder="Share your experience..." required />
              </div>
              <button type="submit" disabled={submittingReview} className="btn-primary w-full py-2.5 disabled:opacity-60">
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-3">Please sign in to write a review</p>
              <button onClick={() => navigate('/login')} className="btn-primary px-6">Sign In</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
