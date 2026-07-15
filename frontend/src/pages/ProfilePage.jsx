import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    password: '',
    address: { street: user?.address?.street || '', city: user?.address?.city || '', zipCode: user?.address?.zipCode || '', country: user?.address?.country || 'India' },
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name: form.name, email: form.email, phone: form.phone, address: form.address };
      if (form.password) payload.password = form.password;
      const { data } = await updateProfile(payload);
      updateUser(data);
      toast.success('Profile updated!');
      setForm(f => ({ ...f, password: '' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Account</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-20 h-20 bg-amazon-blue rounded-full flex items-center justify-center mb-3">
              <span className="text-white text-3xl font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
            </div>
            <h2 className="font-bold text-lg">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            {user?.isAdmin && <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded mt-1">Admin</span>}
          </div>
          <nav className="space-y-1">
            {[
              { to: '/profile', label: 'My Profile' },
              { to: '/orders', label: 'My Orders' },
              { to: '/wishlist', label: 'My Wishlist' },
            ].map(item => (
              <Link key={item.to} to={item.to} className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-100">{item.label}</Link>
            ))}
          </nav>
        </div>

        {/* Form */}
        <div className="md:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h2 className="font-bold mb-6 text-lg">Edit Profile</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">New Password</label>
                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input-field" placeholder="Leave blank to keep current" />
              </div>
            </div>
            <hr />
            <h3 className="font-semibold text-sm">Delivery Address</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Street</label>
                <input value={form.address.street} onChange={e => setForm({ ...form, address: { ...form.address, street: e.target.value } })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input value={form.address.city} onChange={e => setForm({ ...form, address: { ...form.address, city: e.target.value } })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">PIN Code</label>
                <input value={form.address.zipCode} onChange={e => setForm({ ...form, address: { ...form.address, zipCode: e.target.value } })} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Country</label>
                <input value={form.address.country} onChange={e => setForm({ ...form, address: { ...form.address, country: e.target.value } })} className="input-field" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 disabled:opacity-60">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
