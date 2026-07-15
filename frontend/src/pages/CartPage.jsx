import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { cartItems, addItem, removeItem, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleQtyChange = async (item, newQty) => {
    if (newQty < 1) { await removeItem(item.product._id || item.product); return; }
    await addItem(item.product._id || item.product, newQty);
  };

  const handleRemove = async (id) => {
    await removeItem(id);
    toast.success('Item removed');
  };

  const tax = cartTotal * 0.18;
  const shipping = cartTotal > 499 ? 0 : 40;
  const total = cartTotal + tax + shipping;

  if (cartItems.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <FiShoppingBag className="text-7xl text-gray-300 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
      <p className="text-gray-500 mb-6">Add items to get started</p>
      <Link to="/products" className="btn-primary px-8 py-3 inline-block">Shop Now</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-8">
        {/* Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => {
            const pid = item.product?._id || item.product;
            return (
              <div key={pid} className="bg-white rounded-lg shadow-sm p-4 flex gap-4">
                <Link to={`/product/${pid}`}>
                  <img src={item.image} alt={item.name}
                    className="w-24 h-24 object-contain rounded border"
                    onError={e => e.target.src = 'https://via.placeholder.com/96'} />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${pid}`} className="font-medium text-gray-800 hover:text-blue-600 line-clamp-2">{item.name}</Link>
                  <p className="text-green-600 text-sm mt-1">In Stock</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border rounded-md">
                      <button onClick={() => handleQtyChange(item, item.qty - 1)} className="px-2 py-1 hover:bg-gray-100"><FiMinus className="text-sm" /></button>
                      <span className="px-3 text-sm font-medium">{item.qty}</span>
                      <button onClick={() => handleQtyChange(item, item.qty + 1)} className="px-2 py-1 hover:bg-gray-100"><FiPlus className="text-sm" /></button>
                    </div>
                    <button onClick={() => handleRemove(pid)} className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm">
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-lg">₹{(item.price * item.qty).toLocaleString()}</p>
                  <p className="text-xs text-gray-400">₹{item.price.toLocaleString()} each</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:w-80">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Items ({cartItems.reduce((a, i) => a + i.qty, 0)})</span><span>₹{cartTotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>GST (18%)</span><span>₹{tax.toFixed(0)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
              {shipping === 0 && <p className="text-xs text-green-600">✓ Free delivery applied</p>}
              <hr />
              <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{total.toFixed(0)}</span></div>
            </div>
            <button onClick={() => user ? navigate('/checkout') : navigate('/login?redirect=checkout')}
              className="w-full btn-secondary py-3 mt-4 text-base">
              Proceed to Checkout
            </button>
            <Link to="/products" className="block text-center text-blue-600 hover:underline text-sm mt-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
