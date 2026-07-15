const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const User = require('../models/User');
const Product = require('../models/Product');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'admin123', isAdmin: true },
  { name: 'John Doe', email: 'john@example.com', password: 'john123' },
  { name: 'Jane Doe', email: 'jane@example.com', password: 'jane123' },
];

const products = [
  { name: 'iPhone 15 Pro Max', brand: 'Apple', category: 'Electronics', price: 134900, originalPrice: 149900, discount: 10, description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and a pro camera system.', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', countInStock: 50, rating: 4.8, numReviews: 120, isFeatured: true },
  { name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'Electronics', price: 124999, originalPrice: 134999, discount: 7, description: 'Galaxy AI is here. Unleash your creativity with the most powerful Galaxy ever.', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', countInStock: 35, rating: 4.7, numReviews: 98, isFeatured: true },
  { name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', category: 'Electronics', price: 24990, originalPrice: 34990, discount: 28, description: 'Industry-leading noise canceling headphones with exceptional sound quality.', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', countInStock: 80, rating: 4.9, numReviews: 200, isFeatured: true },
  { name: 'MacBook Pro 14" M3', brand: 'Apple', category: 'Computers', price: 168900, originalPrice: 179900, discount: 6, description: 'Supercharged by M3 Pro or M3 Max, MacBook Pro takes its power further than ever.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', countInStock: 20, rating: 4.9, numReviews: 75, isFeatured: true },
  { name: 'Nike Air Max 270', brand: 'Nike', category: 'Footwear', price: 9995, originalPrice: 12995, discount: 23, description: 'The Nike Air Max 270 delivers visible cushioning under every step.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', countInStock: 100, rating: 4.5, numReviews: 310, isFeatured: false },
  { name: 'Levi\'s 511 Slim Fit Jeans', brand: 'Levi\'s', category: 'Clothing', price: 2999, originalPrice: 3999, discount: 25, description: 'The 511 slim fit jeans sit below the waist with a slim leg from hip to ankle.', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', countInStock: 200, rating: 4.4, numReviews: 450, isFeatured: false },
  { name: 'Instant Pot Duo 7-in-1', brand: 'Instant Pot', category: 'Kitchen', price: 8499, originalPrice: 11999, discount: 29, description: '7-in-1 electric pressure cooker: Pressure Cooker, Slow Cooker, Rice Cooker, Steamer, and more.', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', countInStock: 60, rating: 4.7, numReviews: 890, isFeatured: true },
  { name: 'The Alchemist - Paulo Coelho', brand: 'HarperCollins', category: 'Books', price: 299, originalPrice: 499, discount: 40, description: 'A magical story about following your dreams. One of the best-selling books in history.', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', countInStock: 500, rating: 4.8, numReviews: 1200, isFeatured: false },
  { name: 'Dyson V15 Detect Vacuum', brand: 'Dyson', category: 'Home Appliances', price: 52900, originalPrice: 62900, discount: 15, description: 'Dyson\'s most powerful cord-free vacuum with laser dust detection.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', countInStock: 25, rating: 4.6, numReviews: 145, isFeatured: false },
  { name: 'ASUS ROG Gaming Monitor 27"', brand: 'ASUS', category: 'Computers', price: 34990, originalPrice: 42990, discount: 18, description: '27" 2K QHD 165Hz IPS gaming monitor with G-SYNC compatibility.', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', countInStock: 40, rating: 4.7, numReviews: 89, isFeatured: true },
  { name: 'Adidas Ultraboost 23', brand: 'Adidas', category: 'Footwear', price: 16999, originalPrice: 19999, discount: 15, description: 'Experience incredible energy return with every stride in these premium running shoes.', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400', countInStock: 75, rating: 4.6, numReviews: 225 },
  { name: 'boAt Airdopes 141', brand: 'boAt', category: 'Electronics', price: 999, originalPrice: 2990, discount: 66, description: 'True wireless earbuds with 42H playtime, BEAST Mode for gaming, and IPX4 water resistance.', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', countInStock: 300, rating: 4.2, numReviews: 5600, isFeatured: false },
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id;
    const sampleProducts = products.map(p => ({ ...p, user: adminUser }));
    await Product.insertMany(sampleProducts);
    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const Order = require('../models/Order');
if (process.argv[2] === '-d') destroyData();
else importData();
