import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard/ProductCard';
import { FiFilter, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [openSections, setOpenSections] = useState({ category: true, price: true, rating: true });

  const [filters, setFilters] = useState({
    keyword: params.get('keyword') || '',
    category: params.get('category') || '',
    minPrice: '', maxPrice: '',
    rating: '',
    sort: params.get('sort') || 'newest',
  });

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data));
  }, []);

  useEffect(() => {
    const newKeyword = params.get('keyword') || '';
    const newCategory = params.get('category') || '';
    setFilters(f => ({ ...f, keyword: newKeyword, category: newCategory }));
  }, [location.search]);

  useEffect(() => {
    setLoading(true);
    const query = { page, pageSize: 12, ...filters };
    Object.keys(query).forEach(k => !query[k] && delete query[k]);
    getProducts(query)
      .then(({ data }) => { setProducts(data.products); setPages(data.pages); setTotal(data.total); })
      .finally(() => setLoading(false));
  }, [filters, page]);

  const toggleSection = (s) => setOpenSections(o => ({ ...o, [s]: !o[s] }));

  const FilterSection = ({ title, id, children }) => (
    <div className="border-b pb-4 mb-4">
      <button onClick={() => toggleSection(id)} className="flex justify-between items-center w-full font-semibold text-sm mb-2">
        {title}
        {openSections[id] ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      {openSections[id] && children}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            {filters.keyword ? `Results for "${filters.keyword}"` : filters.category || 'All Products'}
          </h1>
          <p className="text-sm text-gray-500">{total} results</p>
        </div>
        <div className="flex gap-3 items-center">
          <button onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-1 px-3 py-2 bg-white border rounded-md text-sm">
            <FiFilter /> Filters
          </button>
          <select value={filters.sort} onChange={e => setFilters({ ...filters, sort: e.target.value })}
            className="input-field w-auto text-sm">
            <option value="newest">Newest First</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-64 flex-shrink-0`}>
          <div className="bg-white rounded-lg p-4 shadow-sm sticky top-20">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold">Filters</h2>
              <button onClick={() => setFilters({ keyword: '', category: '', minPrice: '', maxPrice: '', rating: '', sort: 'newest' })}
                className="text-xs text-blue-600 hover:underline">Clear all</button>
            </div>

            <FilterSection title="Category" id="category">
              <div className="space-y-1">
                {['', ...categories].map(cat => (
                  <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:text-amazon-orange">
                    <input type="radio" name="category" value={cat}
                      checked={filters.category === cat}
                      onChange={() => setFilters({ ...filters, category: cat })}
                      className="accent-amazon-orange" />
                    {cat || 'All Categories'}
                  </label>
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Price Range (₹)" id="price">
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={filters.minPrice}
                  onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
                  className="input-field text-sm" />
                <input type="number" placeholder="Max" value={filters.maxPrice}
                  onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="input-field text-sm" />
              </div>
            </FilterSection>

            <FilterSection title="Min Rating" id="rating">
              {[4, 3, 2, 1].map(r => (
                <label key={r} className="flex items-center gap-2 text-sm cursor-pointer mb-1">
                  <input type="radio" name="rating" value={r}
                    checked={filters.rating === String(r)}
                    onChange={() => setFilters({ ...filters, rating: String(r) })}
                    className="accent-amazon-orange" />
                  {r}★ & above
                </label>
              ))}
            </FilterSection>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="bg-gray-200 h-44 rounded mb-3" />
                  <div className="bg-gray-200 h-4 rounded mb-2" />
                  <div className="bg-gray-200 h-3 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-xl font-semibold text-gray-600">No products found</p>
              <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {products.map(product => <ProductCard key={product._id} product={product} />)}
              </div>
              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button disabled={page === 1} onClick={() => setPage(page - 1)}
                    className="px-3 py-2 border rounded disabled:opacity-40 hover:bg-gray-100 text-sm">← Prev</button>
                  {[...Array(pages)].map((_, i) => (
                    <button key={i} onClick={() => setPage(i + 1)}
                      className={`px-3 py-2 border rounded text-sm ${page === i + 1 ? 'bg-amazon-yellow font-bold' : 'hover:bg-gray-100'}`}>
                      {i + 1}
                    </button>
                  ))}
                  <button disabled={page === pages} onClick={() => setPage(page + 1)}
                    className="px-3 py-2 border rounded disabled:opacity-40 hover:bg-gray-100 text-sm">Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
