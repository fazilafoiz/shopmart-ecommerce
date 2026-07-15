import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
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
        <h1 className="text-2xl font-medium mb-6">Sign In</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="input-field" placeholder="Enter your email" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="input-field" placeholder="Enter your password" required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full btn-primary py-2.5 text-sm disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-4 text-center">
          By continuing, you agree to ShopMart's Conditions of Use and Privacy Notice.
        </p>
        <hr className="my-4" />
        <p className="text-sm text-center text-gray-600">
          New to ShopMart?{' '}
          <Link to={redirect !== '/' ? `/register?redirect=${redirect}` : '/register'}
            className="text-blue-600 hover:underline font-medium">
            Create your ShopMart account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
