const asyncHandler = require('express-async-handler');
const Wishlist = require('../models/Wishlist');

const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');
  res.json(wishlist || { products: [] });
});

const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) wishlist = new Wishlist({ user: req.user._id, products: [] });
  if (!wishlist.products.includes(productId)) wishlist.products.push(productId);
  await wishlist.save();
  res.json(wishlist);
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id });
  if (wishlist) {
    wishlist.products = wishlist.products.filter(p => p.toString() !== req.params.id);
    await wishlist.save();
    res.json(wishlist);
  } else {
    res.status(404); throw new Error('Wishlist not found');
  }
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
