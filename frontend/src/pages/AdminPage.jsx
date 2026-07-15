import { useState, useEffect } from 'react';
import { getProducts, getOrders, getUsers, deleteProduct, updateOrderStatus, deleteUser, createProduct } from '../services/api';
import toast from 'react-hot-toast';
import { FiUsers, FiPackage, FiShoppingBag, FiDollarSign, FiTrash2, FiEdit, FiPlus, FiX } from 'react-icons/fi';

const AdminPage = () => {
  const [tab, setTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', brand: '', category: '', price: '', originalPrice: '', countInStock: '', description: '', image: '', discount: 0, isFeatured: false });

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [p, o, u] = await Promise.all([getProducts({ pageSize: 100 }), getOrders(), getUsers()]);
      setProducts(p.data.products); setOrders(o.data); setUsers(u.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  const totalRevenue = orders.filter(o => o.isPaid).reduce((a, o) => a + o.totalPrice, 0);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id); toast.success('Product deleted'); fetchAll();
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await deleteUser(id); toast.success('User deleted'); fetchAll();
  };

  const handleOrderStatus = async (id, status) => {
    await updateOrderStatus(id, { status }); toast.success('Status updated'); fetchAll();
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await createProduct({ ...newProduct, price: Number(newProduct.price), originalPrice: Number(newProduct.originalPrice || newProduct.price), countInStock: Number(newProduct.countInStock) });
      toast.success('Product created!'); setShowProductForm(false);
      setNewProduct({ name: '', brand: '', category: '', price: '', originalPrice: '', countInStock: '', description: '', image: '', discount: 0, isFeatured: false });
      fetchAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Error creating product'); }
  };

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: FiDollarSign, color: 'bg-green-100 text-green-700' },
    { label: 'Total Orders', value: orders.length, icon: FiShoppingBag, color: 'bg-blue-100 text-blue-700' },
    { label: 'Total Products', value: products.length, icon: FiPackage, color: 'bg-purple-100 text-purple-700' },
    { label: 'Total Users', value: users.length, icon: FiUsers, color: 'bg-yellow-100 text-yellow-700' },
  ];

  const tabs = ['dashboard', 'products', 'orders', 'users'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-colors ${tab === t ? 'border-amazon-orange text-amazon-orange' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'dashboard' && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-lg shadow-sm p-5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${s.color}`}><s.icon /></div>
                <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold mb-4">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left border-b text-gray-500 text-xs uppercase">{['Order ID','Customer','Total','Status','Date'].map(h => <th key={h} className="pb-2 pr-4">{h}</th>)}</tr></thead>
                <tbody>
                  {orders.slice(0,5).map(o => (
                    <tr key={o._id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="py-3 pr-4 font-mono text-xs">{o._id.slice(-8)}</td>
                      <td className="py-3 pr-4">{o.user?.name || 'N/A'}</td>
                      <td className="py-3 pr-4 font-semibold">₹{o.totalPrice.toLocaleString()}</td>
                      <td className="py-3 pr-4"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${o.status === 'delivered' ? 'bg-green-100 text-green-700' : o.status === 'shipped' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span></td>
                      <td className="py-3 text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'products' && (
        <div className="bg-white rounded-lg shadow-sm">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="font-bold">Products ({products.length})</h2>
            <button onClick={() => setShowProductForm(true)} className="btn-primary flex items-center gap-1 text-sm px-3 py-2"><FiPlus /> Add Product</button>
          </div>
          {showProductForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
                <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-lg">Add New Product</h3><button onClick={() => setShowProductForm(false)}><FiX /></button></div>
                <form onSubmit={handleCreateProduct} className="grid grid-cols-2 gap-4">
                  {[['name','Product Name',2],['brand','Brand'],['category','Category'],['price','Price (₹)'],['originalPrice','Original Price (₹)'],['countInStock','Stock'],['image','Image URL',2],['description','Description',2]].map(([key,label,cols]) => (
                    <div key={key} className={cols === 2 ? 'col-span-2' : ''}>
                      <label className="block text-xs font-medium mb-1">{label}</label>
                      {key === 'description' ? (
                        <textarea value={newProduct[key]} onChange={e => setNewProduct({...newProduct,[key]:e.target.value})} className="input-field text-sm" rows={3} required />
                      ) : (
                        <input type={['price','originalPrice','countInStock'].includes(key) ? 'number' : 'text'} value={newProduct[key]} onChange={e => setNewProduct({...newProduct,[key]:e.target.value})} className="input-field text-sm" required />
                      )}
                    </div>
                  ))}
                  <div className="col-span-2 flex items-center gap-2">
                    <input type="checkbox" id="featured" checked={newProduct.isFeatured} onChange={e => setNewProduct({...newProduct,isFeatured:e.target.checked})} />
                    <label htmlFor="featured" className="text-sm">Featured Product</label>
                  </div>
                  <div className="col-span-2 flex gap-3 pt-2">
                    <button type="submit" className="btn-primary flex-1 py-2">Create Product</button>
                    <button type="button" onClick={() => setShowProductForm(false)} className="flex-1 border py-2 rounded-md hover:bg-gray-50">Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left bg-gray-50 text-xs uppercase text-gray-500">{['Image','Name','Category','Price','Stock','Actions'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3"><img src={p.image} alt={p.name} className="w-10 h-10 object-contain" onError={e => e.target.src='https://via.placeholder.com/40'} /></td>
                    <td className="px-4 py-3 max-w-xs"><p className="line-clamp-1 font-medium">{p.name}</p><p className="text-xs text-gray-400">{p.brand}</p></td>
                    <td className="px-4 py-3 text-gray-500">{p.category}</td>
                    <td className="px-4 py-3 font-semibold">₹{p.price.toLocaleString()}</td>
                    <td className="px-4 py-3"><span className={p.countInStock > 0 ? 'text-green-600' : 'text-red-500'}>{p.countInStock}</span></td>
                    <td className="px-4 py-3"><button onClick={() => handleDeleteProduct(p._id)} className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded"><FiTrash2 /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b"><h2 className="font-bold">Orders ({orders.length})</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left bg-gray-50 text-xs uppercase text-gray-500">{['Order ID','Customer','Total','Paid','Status','Update Status'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-10)}</td>
                    <td className="px-4 py-3">{o.user?.name || 'N/A'}</td>
                    <td className="px-4 py-3 font-semibold">₹{o.totalPrice.toLocaleString()}</td>
                    <td className="px-4 py-3"><span className={o.isPaid ? 'text-green-600' : 'text-red-500'}>{o.isPaid ? '✓ Paid' : '✗ Unpaid'}</span></td>
                    <td className="px-4 py-3 capitalize">{o.status}</td>
                    <td className="px-4 py-3">
                      <select value={o.status} onChange={e => handleOrderStatus(o._id, e.target.value)} className="input-field w-auto text-xs py-1">
                        {['pending','processing','shipped','delivered','cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b"><h2 className="font-bold">Users ({users.length})</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left bg-gray-50 text-xs uppercase text-gray-500">{['Name','Email','Role','Joined','Actions'].map(h => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{u.name}</td>
                    <td className="px-4 py-3 text-gray-500">{u.email}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded text-xs font-medium ${u.isAdmin ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{u.isAdmin ? 'Admin' : 'User'}</span></td>
                    <td className="px-4 py-3 text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">{!u.isAdmin && <button onClick={() => handleDeleteUser(u._id)} className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded"><FiTrash2 /></button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
