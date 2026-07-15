import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist } from '../services/api';
import ProductCard from '../components/ProductCard/ProductCard';
import { FiHeart } from 'react-icons/fi';

const WishlistPage = () => {
  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    getWishlist().then(({ data }) => {
      setProducts(data.products || []);
      setWishlistIds((data.products || []).map(p => p._id));
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchWishlist(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Wishlist ({products.length})</h1>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="card p-4 animate-pulse"><div className="bg-gray-200 h-48 rounded mb-3" /><div className="bg-gray-200 h-4 rounded" /></div>)}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <FiHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-600">Your wishlist is empty</p>
          <p className="text-gray-400 mt-2 mb-6">Save products you love to your wishlist</p>
          <Link to="/products" className="btn-primary px-8 py-2.5 inline-block">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map(product => (
            <ProductCard key={product._id} product={product} wishlistIds={wishlistIds} onWishlistUpdate={fetchWishlist} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
