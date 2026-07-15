import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../services/api';
import { FiPackage, FiTruck, FiCheck, FiX, FiClock } from 'react-icons/fi';

const statusConfig = {
  pending: { icon: FiClock, color: 'text-yellow-600 bg-yellow-50', label: 'Pending' },
  processing: { icon: FiPackage, color: 'text-blue-600 bg-blue-50', label: 'Processing' },
  shipped: { icon: FiTruck, color: 'text-purple-600 bg-purple-50', label: 'Shipped' },
  delivered: { icon: FiCheck, color: 'text-green-600 bg-green-50', label: 'Delivered' },
  cancelled: { icon: FiX, color: 'text-red-600 bg-red-50', label: 'Cancelled' },
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(({ data }) => { setOrders(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8"><div className="animate-pulse space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="bg-gray-200 h-36 rounded-lg" />)}</div></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm">
          <FiPackage className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-600">No orders yet</p>
          <p className="text-gray-400 mt-2 mb-6">Start shopping to place your first order</p>
          <Link to="/products" className="btn-primary px-8 py-2.5 inline-block">Shop Now</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const sc = statusConfig[order.status] || statusConfig.pending;
            const Icon = sc.icon;
            return (
              <div key={order._id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-gray-50 border-b">
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div><p className="text-gray-500 text-xs">ORDER PLACED</p><p className="font-medium">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p></div>
                    <div><p className="text-gray-500 text-xs">TOTAL</p><p className="font-medium">₹{order.totalPrice.toLocaleString()}</p></div>
                    <div><p className="text-gray-500 text-xs">PAYMENT</p><p className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-red-500'}`}>{order.isPaid ? 'Paid' : 'Pending'}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${sc.color}`}>
                      <Icon /> {sc.label}
                    </span>
                    <Link to={`/order/${order._id}`} className="text-blue-600 hover:underline text-sm font-medium">View Details →</Link>
                  </div>
                </div>
                <div className="px-6 py-4">
                  <div className="flex gap-3 overflow-x-auto">
                    {order.orderItems.slice(0, 4).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-14 h-14 object-contain border rounded p-1"
                          onError={e => e.target.src = 'https://via.placeholder.com/56'} />
                        <div className="hidden sm:block">
                          <p className="text-xs text-gray-600 line-clamp-1 max-w-32">{item.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                        </div>
                      </div>
                    ))}
                    {order.orderItems.length > 4 && (
                      <div className="flex items-center text-sm text-gray-400">+{order.orderItems.length - 4} more</div>
                    )}
                  </div>
                  {order.trackingNumber && (
                    <p className="text-xs text-gray-500 mt-3">Tracking: <span className="font-mono">{order.trackingNumber}</span></p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
