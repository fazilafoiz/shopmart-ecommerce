import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProducts } from '../services/api';
import ProductCard from '../components/ProductCard/ProductCard';
import { FiChevronRight, FiArrowRight, FiZap, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';

const banners = [
  {
    title: 'Next-Gen Electronics',
    subtitle: 'Discover the latest gadgets at unbeatable prices',
    cta: 'Shop Electronics',
    link: '/products?category=Electronics',
    gradient: 'from-blue-600 via-blue-700 to-indigo-800',
    emoji: '📱',
    badge: 'Up to 40% off',
  },
  {
    title: 'Fashion Forward',
    subtitle: 'Trending styles for every occasion',
    cta: 'Explore Fashion',
    link: '/products?category=Clothing',
    gradient: 'from-violet-600 via-purple-700 to-indigo-800',
    emoji: '👗',
    badge: 'New Arrivals',
  },
  {
    title: 'Kitchen & Home',
    subtitle: 'Everything you need to elevate your space',
    cta: 'Shop Home',
    link: '/products?category=Kitchen',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    emoji: '🏠',
    badge: 'Best Sellers',
  },
];

const categoryCards = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300', emoji: '📱' },
  { name: 'Computers', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300', emoji: '💻' },
  { name: 'Clothing', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300', emoji: '👕' },
  { name: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300', emoji: '👟' },
  { name: 'Books', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300', emoji: '📚' },
  { name: 'Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300', emoji: '🍳' },
  { name: 'Home Appliances', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', emoji: '🏠' },
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300', emoji: '⚽' },
];

const features = [
  { icon: FiTruck, title: 'Free Delivery', subtitle: 'On orders above ₹499', color: 'text-blue-600 bg-blue-50' },
  { icon: FiShield, title: 'Secure Payments', subtitle: 'Stripe-powered checkout', color: 'text-green-600 bg-green-50' },
  { icon: FiRefreshCw, title: 'Easy Returns', subtitle: '30-day return policy', color: 'text-purple-600 bg-purple-50' },
  { icon: FiZap, title: 'Fast Delivery', subtitle: '2-5 business days', color: 'text-amber-600 bg-amber-50' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    getFeaturedProducts().then(({ data }) => { setFeatured(data); setLoading(false); }).catch(() => setLoading(false));
    const interval = setInterval(() => setBannerIdx(i => (i + 1) % banners.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const banner = banners[bannerIdx];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className={`relative bg-gradient-to-br ${banner.gradient} text-white overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-10 w-48 h-48 rounded-full bg-white blur-2xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-white/30">
              {banner.emoji} {banner.badge}
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">{banner.title}</h1>
            <p className="text-xl text-white/80 mb-8">{banner.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link to={banner.link} className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
                {banner.cta} <FiArrowRight />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors">
                Browse All
              </Link>
            </div>
          </div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button key={i} onClick={() => setBannerIdx(i)}
              className={`rounded-full transition-all duration-300 ${i === bannerIdx ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/40'}`} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Features */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {features.map(f => (
            <div key={f.title} className="card p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${f.color}`}>
                <f.icon className="text-lg" />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">{f.title}</p>
                <p className="text-xs text-gray-400">{f.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-black text-gray-800">Shop by Category</h2>
            <Link to="/products" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1">View all <FiChevronRight /></Link>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-3">
            {categoryCards.map(cat => (
              <Link key={cat.name} to={`/products?category=${cat.name}`}
                className="card p-3 text-center hover:border-primary border border-transparent group cursor-pointer">
                <div className="w-12 h-12 mx-auto mb-2 rounded-2xl bg-primary-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {cat.emoji}
                </div>
                <p className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">{cat.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Flash Deals Banner */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FiZap className="text-white text-xl" />
              <span className="text-white font-black text-xl">Flash Deals</span>
            </div>
            <p className="text-white/90 text-sm">Limited time offers — grab them before they're gone!</p>
          </div>
          <Link to="/products?sort=popular" className="bg-white text-amber-600 font-bold px-6 py-2.5 rounded-xl hover:bg-amber-50 transition-colors flex-shrink-0">
            View All Deals →
          </Link>
        </div>

        {/* Featured Products */}
        <section>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-2xl font-black text-gray-800">Featured Products</h2>
              <p className="text-gray-400 text-sm">Handpicked deals just for you</p>
            </div>
            <Link to="/products" className="btn-outline text-sm px-4 py-2 flex items-center gap-1">
              See All <FiChevronRight />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="bg-gray-100 h-44 rounded-xl mb-3" />
                  <div className="bg-gray-100 h-4 rounded mb-2" />
                  <div className="bg-gray-100 h-3 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {featured.map(product => <ProductCard key={product._id} product={product} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
