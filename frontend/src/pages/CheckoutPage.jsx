import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, createPaymentIntent, getStripeConfig } from '../services/api';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import { FiCheck } from 'react-icons/fi';

const STEPS = ['Shipping', 'Payment', 'Review'];

const CheckoutForm = ({ clientSecret, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: elements.getElement(CardElement) },
    });
    setProcessing(false);
    if (error) { toast.error(error.message); }
    else if (paymentIntent.status === 'succeeded') { onSuccess(paymentIntent); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="border rounded-md p-4 mb-4 bg-gray-50">
        <CardElement options={{ style: { base: { fontSize: '16px', color: '#1a1a1a', '::placeholder': { color: '#aab7c4' } } } }} />
      </div>
      <p className="text-xs text-gray-500 mb-4">Test card: 4242 4242 4242 4242 | Any future date | Any 3-digit CVC</p>
      <button type="submit" disabled={!stripe || processing}
        className="w-full btn-secondary py-3 disabled:opacity-60">
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
};

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCartItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [stripePromise, setStripePromise] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  const [shipping, setShipping] = useState({
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    postalCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
  });

  const tax = cartTotal * 0.18;
  const shippingPrice = cartTotal > 499 ? 0 : 40;
  const total = cartTotal + tax + shippingPrice;

  useEffect(() => {
    if (!cartItems.length) navigate('/cart');
  }, []);

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handleProceedToPayment = async () => {
    try {
      const { data: config } = await getStripeConfig();
      setStripePromise(loadStripe(config.publishableKey));
      const { data } = await createPaymentIntent({ amount: total, currency: 'inr' });
      setClientSecret(data.clientSecret);
      setStep(2);
    } catch (err) {
      toast.error('Failed to initialize payment');
    }
  };

  const handlePaymentSuccess = async (paymentIntent) => {
    try {
      const { data: order } = await createOrder({
        orderItems: cartItems.map(i => ({ name: i.name, qty: i.qty, image: i.image, price: i.price, product: i.product._id || i.product })),
        shippingAddress: shipping,
        paymentMethod: 'Stripe',
        taxPrice: tax,
        shippingPrice,
        totalPrice: total,
      });
      await createOrder({ ...order, isPaid: true, paymentResult: { id: paymentIntent.id, status: paymentIntent.status } });
      setCreatedOrder(order);
      await clearCartItems();
      setStep(3);
    } catch (err) {
      toast.error('Order creation failed');
    }
  };

  if (step === 3) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <FiCheck className="text-green-600 text-4xl" />
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed!</h1>
      <p className="text-gray-500 mb-6">Your order has been confirmed and will be delivered soon.</p>
      {createdOrder && <p className="text-sm text-gray-400 mb-8">Order ID: #{createdOrder._id}</p>}
      <div className="flex gap-4 justify-center">
        <button onClick={() => navigate('/orders')} className="btn-primary px-6 py-2.5">View Orders</button>
        <button onClick={() => navigate('/products')} className="btn-secondary px-6 py-2.5">Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Steps */}
      <div className="flex items-center justify-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors
              ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-amazon-yellow text-black' : 'bg-gray-200 text-gray-500'}`}>
              {i < step ? <FiCheck /> : i + 1}
            </div>
            <span className={`ml-2 text-sm font-medium ${i === step ? 'text-gray-800' : 'text-gray-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`mx-4 h-0.5 w-16 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Street Address</label>
                  <input value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })}
                    className="input-field" placeholder="House No., Street, Area" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">City</label>
                    <input value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })}
                      className="input-field" placeholder="City" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">PIN Code</label>
                    <input value={shipping.postalCode} onChange={e => setShipping({ ...shipping, postalCode: e.target.value })}
                      className="input-field" placeholder="PIN Code" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Country</label>
                  <input value={shipping.country} onChange={e => setShipping({ ...shipping, country: e.target.value })}
                    className="input-field" required />
                </div>
                <button type="submit" className="btn-primary w-full py-3">Continue to Payment</button>
              </form>
            </div>
          )}

          {/* Step 1: Payment Method */}
          {step === 1 && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">Payment Method</h2>
              <div className="border-2 border-amazon-yellow rounded-lg p-4 mb-6 flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-amazon-orange rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-amazon-orange rounded-full" />
                </div>
                <div>
                  <p className="font-semibold">Credit / Debit Card</p>
                  <p className="text-xs text-gray-500">Secured by Stripe</p>
                </div>
                <div className="ml-auto flex gap-1 text-xs">
                  {['VISA', 'MC', 'AMEX'].map(c => <span key={c} className="bg-gray-100 px-2 py-1 rounded font-mono">{c}</span>)}
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex-1 border border-gray-300 py-3 rounded-md hover:bg-gray-50">Back</button>
                <button onClick={handleProceedToPayment} className="flex-1 btn-secondary py-3">Proceed to Pay ₹{total.toFixed(0)}</button>
              </div>
            </div>
          )}

          {/* Step 2: Card Payment */}
          {step === 2 && stripePromise && clientSecret && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">Enter Card Details</h2>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm clientSecret={clientSecret} onSuccess={handlePaymentSuccess} />
              </Elements>
              <button onClick={() => setStep(1)} className="mt-3 text-sm text-blue-600 hover:underline">← Back</button>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-white rounded-lg shadow-sm p-6 h-fit sticky top-20">
          <h3 className="font-bold mb-4 text-lg">Order Summary</h3>
          <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
            {cartItems.map(item => (
              <div key={item.product?._id || item.product} className="flex justify-between text-sm">
                <span className="truncate mr-2 text-gray-600">{item.name} × {item.qty}</span>
                <span className="font-medium flex-shrink-0">₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <hr className="mb-3" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Tax (18%)</span><span>₹{tax.toFixed(0)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className={shippingPrice === 0 ? 'text-green-600' : ''}>{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}</span></div>
            <hr />
            <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{total.toFixed(0)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
