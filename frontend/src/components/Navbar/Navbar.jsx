import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiHeart, FiSearch, FiMenu, FiX, FiPackage, FiHome, FiGrid, FiList } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) { navigate(`/products?keyword=${searchQuery.trim()}`); setMobileMenuOpen(false); }
  };

  const handleLogout = () => { logout(); navigate('/'); setUserMenuOpen(false); setMobileMenuOpen(false); };

  const categories = ['Electronics', 'Computers', 'Clothing', 'Footwear', 'Books', 'Kitchen', 'Home Appliances'];

  return (
    <>
      <header className="sticky top-0 z-50 shadow-md">
        {/* Announcement bar - hidden on very small screens */}
        <div className="bg-primary text-white text-xs text-center py-1.5 font-medium hidden sm:block">
          🚚 Free delivery on orders above ₹499 | Code <span className="font-bold">FIRST10</span> for 10% off
        </div>

        {/* Main navbar */}
        <div className="bg-white border-b border-surface-border">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center gap-2 sm:gap-4 h-14 sm:h-16">
            {/* Mobile menu button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              {mobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5 flex-shrink-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center">
                <FiPackage className="text-white text-base sm:text-lg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-primary font-black text-lg sm:text-xl tracking-tight">Shop</span>
                <span className="text-amber-500 font-black text-xs tracking-widest uppercase">Mart</span>
              </div>
            </Link>

            {/* Search - full on desktop, icon-toggle on mobile */}
            <form onSubmit={handleSearch} className="hidden sm:flex flex-1 max-w-2xl mx-auto">
              <div className="flex w-full border-2 border-primary rounded-xl overflow-hidden shadow-sm focus-within:shadow-md transition-shadow">
                <select className="bg-primary-50 text-primary text-sm px-3 border-r border-primary/20 focus:outline-none font-medium hidden md:block">
                  <option value="">All</option>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands..." className="flex-1 px-4 py-2 text-sm focus:outline-none text-gray-700" />
                <button type="submit" className="bg-primary hover:bg-primary-dark px-4 text-white transition-colors">
                  <FiSearch className="text-lg" />
                </button>
              </div>
            </form>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-2 ml-auto">
              {/* Mobile search button */}
              <button onClick={() => setMobileMenuOpen(true)} className="sm:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600">
                <FiSearch className="text-xl" />
              </button>

              {/* Wishlist - hidden on mobile (in bottom nav) */}
              <Link to="/wishlist" className="hidden md:flex p-2.5 rounded-lg hover:bg-primary-50 transition-colors text-gray-600 hover:text-primary">
                <FiHeart className="text-xl" />
              </Link>

              {/* User */}
              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-lg hover:bg-primary-50 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${user ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {user ? user.name.charAt(0).toUpperCase() : <FiUser />}
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-xs text-gray-400 leading-none">{user ? 'Hello,' : 'Sign in'}</p>
                    <p className="text-sm font-semibold leading-none mt-0.5">{user ? user.name.split(' ')[0] : 'Account'}</p>
                  </div>
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-surface-border z-50 overflow-hidden">
                    {user ? (
                      <>
                        <div className="px-4 py-3 bg-primary-50 border-b border-surface-border">
                          <p className="font-semibold text-sm text-gray-800">{user.name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                        <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700">👤 My Profile</Link>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700">📦 My Orders</Link>
                        <Link to="/wishlist" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700">❤️ Wishlist</Link>
                        {user.isAdmin && <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-blue-50 text-sm text-primary font-medium">⚙️ Admin Panel</Link>}
                        <hr className="my-1" />
                        <button onClick={handleLogout} className="flex items-center gap-2 w-full text-left px-4 py-2.5 hover:bg-red-50 text-sm text-red-500 font-medium">🚪 Sign Out</button>
                      </>
                    ) : (
                      <div className="p-4">
                        <Link to="/login" onClick={() => setUserMenuOpen(false)} className="block w-full btn-primary text-center py-2.5 text-sm mb-2">Sign In</Link>
                        <Link to="/register" onClick={() => setUserMenuOpen(false)} className="block w-full btn-outline text-center py-2.5 text-sm">Create Account</Link>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link to="/cart" className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl transition-colors relative shadow-sm">
                <div className="relative">
                  <FiShoppingCart className="text-lg sm:text-xl" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold shadow text-[10px]">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="font-semibold text-sm hidden sm:block">Cart</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Category bar - desktop only */}
        <div className="bg-navy text-white text-sm hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 h-9 overflow-x-auto whitespace-nowrap">
            <Link to="/products" className="px-3 py-1 rounded hover:bg-white/10 transition-colors flex items-center gap-1">
              <FiMenu className="text-xs" /> All
            </Link>
            <div className="w-px h-4 bg-white/20 mx-1" />
            {categories.map(cat => (
              <Link key={cat} to={`/products?category=${cat}`} className="px-3 py-1 rounded hover:bg-white/10 transition-colors text-white/80 hover:text-white">
                {cat}
              </Link>
            ))}
            <div className="w-px h-4 bg-white/20 mx-1" />
            <Link to="/products?sort=popular" className="px-3 py-1 rounded bg-amber-400/20 text-amber-400 hover:bg-amber-400/30 transition-colors font-medium">
              🔥 Deals
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile slide-out menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b bg-primary text-white">
              <div className="flex items-center gap-2">
                <FiPackage className="text-xl" />
                <span className="font-black text-lg">ShopMart</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}><FiX className="text-xl" /></button>
            </div>

            {/* Mobile search */}
            <form onSubmit={handleSearch} className="p-4 border-b">
              <div className="flex border-2 border-primary rounded-xl overflow-hidden">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..." className="flex-1 px-3 py-2.5 text-sm focus:outline-none" />
                <button type="submit" className="bg-primary px-4 text-white"><FiSearch /></button>
              </div>
            </form>

            {/* User info */}
            {user && (
              <div className="px-4 py-3 bg-primary-50 border-b flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </div>
              </div>
            )}

            {/* Categories */}
            <div className="flex-1 overflow-y-auto">
              <p className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Categories</p>
              {categories.map(cat => (
                <Link key={cat} to={`/products?category=${cat}`} onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 border-b border-gray-50 text-sm text-gray-700">
                  {cat}
                </Link>
              ))}
              <hr className="my-2" />
              <p className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Account</p>
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-sm text-gray-700">👤 My Profile</Link>
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-sm text-gray-700">📦 My Orders</Link>
                  <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-sm text-gray-700">❤️ Wishlist</Link>
                  {user.isAdmin && <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-sm text-primary font-medium">⚙️ Admin Panel</Link>}
                  <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-50 text-sm text-red-500">🚪 Sign Out</button>
                </>
              ) : (
                <div className="p-4 space-y-2">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block btn-primary text-center py-3">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block btn-outline text-center py-3">Create Account</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 md:hidden shadow-lg">
        <div className="grid grid-cols-4 h-16">
          {[
            { to: '/', icon: FiHome, label: 'Home' },
            { to: '/products', icon: FiGrid, label: 'Shop' },
            { to: '/wishlist', icon: FiHeart, label: 'Wishlist' },
            { to: '/orders', icon: FiList, label: 'Orders' },
          ].map(item => (
            <Link key={item.to} to={item.to}
              className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-primary transition-colors">
              <item.icon className="text-xl" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Bottom padding for mobile nav */}
      <div className="h-16 md:hidden" />
    </>
  );
};

export default Navbar;
