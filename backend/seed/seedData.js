// Run with: npm run seed
// Wipes existing products/users and inserts demo data, including
// an admin account (admin@example.com / admin123) and a regular
// user (user@example.com / user123) for quick testing.

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { name: 'Demo User', email: 'user@example.com', password: 'user123', role: 'user' },
];

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Over-ear wireless headphones with noise cancellation and 30hr battery life.',
    price: 59.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/400x400?text=Headphones',
    countInStock: 25,
  },
  {
    name: 'Smart Watch',
    description: 'Fitness tracking smart watch with heart-rate monitor and GPS.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/400x400?text=Smart+Watch',
    countInStock: 15,
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight breathable running shoes for everyday training.',
    price: 45.5,
    category: 'Footwear',
    image: 'https://via.placeholder.com/400x400?text=Running+Shoes',
    countInStock: 40,
  },
  {
    name: 'Backpack',
    description: 'Durable 30L backpack with laptop sleeve, perfect for travel or daily use.',
    price: 34.0,
    category: 'Accessories',
    image: 'https://via.placeholder.com/400x400?text=Backpack',
    countInStock: 30,
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable drip coffee maker with 12-cup glass carafe.',
    price: 39.99,
    category: 'Home',
    image: 'https://via.placeholder.com/400x400?text=Coffee+Maker',
    countInStock: 20,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip extra-thick yoga mat with carrying strap.',
    price: 19.99,
    category: 'Fitness',
    image: 'https://via.placeholder.com/400x400?text=Yoga+Mat',
    countInStock: 50,
  },
];

const seed = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.create(users);
    const adminUser = createdUsers.find((u) => u.role === 'admin')._id;

    const productsWithCreator = products.map((p) => ({ ...p, createdBy: adminUser }));
    await Product.insertMany(productsWithCreator);

    console.log('Seed data inserted successfully!');
    console.log('Admin login -> email: admin@example.com / password: admin123');
    console.log('User  login -> email: user@example.com  / password: user123');
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seed();
