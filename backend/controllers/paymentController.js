const asyncHandler = require('express-async-handler');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount, currency = 'inr' } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency,
    metadata: { userId: req.user._id.toString() },
  });
  res.json({ clientSecret: paymentIntent.client_secret });
});

const getStripeConfig = asyncHandler(async (req, res) => {
  res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_your_key_here' });
});

module.exports = { createPaymentIntent, getStripeConfig };
