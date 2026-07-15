import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error("Passwords don't match"); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-12">
      <Link to="/" className="flex items-center mb-6">
        <span className="text-amazon font-bold text-3xl">shop</span>
        <span className="text-gray-800 font-bold text-3xl">Mart</span>
        <span className="text-amazon-orange text-xs ml-0.5 mt-4">.in</span>
      </Link>
      <div className="bg-white p-8 rounded-lg border border-gray-300 w-full max-w-sm shadow-sm">
        <h1 className="text-2xl font-medium mb-6">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: 'Your name', key: 'name', type: 'text', placeholder: 'First and last name' },
            { label: 'Email', key: 'email', type: 'email', placeholder: 'Enter your email' },
            { label: 'Password', key: 'password', type: 'password', placeholder: 'At least 6 characters' },
            { label: 'Re-enter password', key: 'confirmPassword', type: 'password', placeholder: 'Re-enter password' },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
              <input type={field.type} value={form[field.key]} placeholder={field.placeholder}
                onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                className="input-field" required />
            </div>
          ))}
          <button type="submit" disabled={loading}
            className="w-full btn-primary py-2.5 text-sm disabled:opacity-60">
            {loading ? 'Creating account...' : 'Create your ShopMart account'}
          </button>
        </form>
        <hr className="my-4" />
        <p className="text-sm text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
