import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../services/api';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderById(id).then(({ data }) => { setOrder(data); setLoading(false); });
  }, [id]);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse"><div className="bg-gray-200 h-96 rounded-lg" /></div>;
  if (!order) return <div className="text-center py-16">Order not found</div>;

  const steps = ['pending', 'processing', 'shipped', 'delivered'];
  const currentStep = steps.indexOf(order.status);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Order Details</h1>
        <Link to="/orders" className="text-blue-600 hover:underline text-sm">← Back to Orders</Link>
      </div>
      <p className="text-sm text-gray-500 mb-6">Order ID: #{order._id}</p>

      {/* Tracking */}
      {order.status !== 'cancelled' && (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="font-bold mb-4">Order Tracking</h2>
          <div className="flex items-center justify-between">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                    ${i <= currentStep ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                    {i <= currentStep ? '✓' : i + 1}
                  </div>
                  <span className="text-xs mt-1 capitalize text-gray-600">{step}</span>
                </div>
                {i < steps.length - 1 && <div className={`flex-1 h-1 mx-1 ${i < currentStep ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold mb-4">Items Ordered</h2>
            <div className="space-y-3">
              {order.orderItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-2 border-b last:border-0">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-contain border rounded p-1"
                    onError={e => e.target.src = 'https://via.placeholder.com/64'} />
                  <div className="flex-1">
                    <Link to={`/product/${item.product}`} className="text-sm font-medium hover:text-blue-600">{item.name}</Link>
                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                  </div>
                  <p className="font-semibold">₹{(item.price * item.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-bold mb-3">Shipping Address</h2>
            <p className="text-sm text-gray-600">{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
          <h2 className="font-bold mb-4">Payment Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{(order.totalPrice - order.taxPrice - order.shippingPrice).toFixed(0)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>₹{order.taxPrice.toFixed(0)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span></div>
            <hr />
            <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{order.totalPrice.toLocaleString()}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-gray-500">Payment Method: {order.paymentMethod}</p>
            <p className={`text-xs font-semibold mt-1 ${order.isPaid ? 'text-green-600' : 'text-red-500'}`}>
              {order.isPaid ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}` : 'Not Paid'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
