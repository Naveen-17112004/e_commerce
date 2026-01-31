const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const products = [
  {
    name: 'Modern Gray Sofa',
    description: 'A sleek and comfortable gray sofa perfect for modern living rooms. Features high-quality upholstery and sturdy wooden frame.',
    price: 24999,
    category: 'Sofa',
    image: '/images/sofa.jpg',
    stock: 15,
    rating: 4.5,
    reviews: 28,
  },
  {
    name: 'Leather Recliner Chair',
    description: 'Premium leather recliner with motorized footrest. Perfect for relaxation and comfort.',
    price: 15999,
    category: 'Chair',
    image: '/images/s1.jpg',
    stock: 10,
    rating: 4.8,
    reviews: 42,
  },
  {
    name: 'Wooden Dining Table',
    description: 'Elegant wooden dining table with space for 6 chairs. Made from premium quality wood.',
    price: 18999,
    category: 'Table',
    image: '/images/s3.jpg',
    stock: 8,
    rating: 4.6,
    reviews: 35,
  },
  {
    name: 'Queen Size Bed Frame',
    description: 'Sturdy queen size bed frame with storage underneath. Perfect for modern bedrooms.',
    price: 22999,
    category: 'Bed',
    image: '/images/s4.jpg',
    stock: 12,
    rating: 4.4,
    reviews: 31,
  },
  {
    name: 'Wooden Storage Cabinet',
    description: 'Multi-purpose wooden cabinet with shelves and drawers. Great for storage and organization.',
    price: 12999,
    category: 'Cabinet',
    image: '/images/s5.jpg',
    stock: 20,
    rating: 4.3,
    reviews: 24,
  },
  {
    name: 'Computer Desk',
    description: 'Spacious computer desk with cable management and storage. Ideal for work from home.',
    price: 8999,
    category: 'Desk',
    image: '/images/s.jpg',
    stock: 25,
    rating: 4.5,
    reviews: 18,
  },
  {
    name: 'L-Shaped Sectional Sofa',
    description: 'Large L-shaped sectional sofa with chaise lounge. Perfect for spacious living rooms.',
    price: 35999,
    category: 'Sofa',
    image: '/images/s6.jpg',
    stock: 7,
    rating: 4.7,
    reviews: 53,
  },
  {
    name: 'Office Chair',
    description: 'Ergonomic office chair with lumbar support and adjustable height. Great for long work hours.',
    price: 7999,
    category: 'Chair',
    image: '/images/s1.jpg',
    stock: 30,
    rating: 4.4,
    reviews: 45,
  },
  {
    name: 'Coffee Table',
    description: 'Glass and metal coffee table with minimalist design. Adds elegance to any living room.',
    price: 5999,
    category: 'Table',
    image: '/images/s3.jpg',
    stock: 22,
    rating: 4.3,
    reviews: 19,
  },
  {
    name: 'Twin Size Bed',
    description: 'Compact twin size bed with built-in storage. Perfect for kids rooms and guest bedrooms.',
    price: 14999,
    category: 'Bed',
    image: '/images/s4.jpg',
    stock: 18,
    rating: 4.2,
    reviews: 26,
  },
  {
    name: 'Velvet Accent Chair',
    description: 'Luxurious velvet accent chair in modern design. Perfect for adding elegance to any space.',
    price: 11999,
    category: 'Chair',
    image: '/images/h1.jpg',
    stock: 14,
    rating: 4.6,
    reviews: 38,
  },
  {
    name: 'Industrial Style Bookshelf',
    description: 'Sturdy industrial bookshelf with metal frame and wooden shelves. Great for storage.',
    price: 9999,
    category: 'Cabinet',
    image: '/images/h2.jpg',
    stock: 16,
    rating: 4.4,
    reviews: 22,
  },
  {
    name: 'Modern Console Table',
    description: 'Sleek console table with contemporary design. Perfect for entryways and living spaces.',
    price: 7999,
    category: 'Table',
    image: '/images/h3.jpg',
    stock: 19,
    rating: 4.3,
    reviews: 25,
  },
  {
    name: 'King Size Platform Bed',
    description: 'Spacious king size platform bed with minimalist frame. Ideal for master bedrooms.',
    price: 34999,
    category: 'Bed',
    image: '/images/h4.jpg',
    stock: 6,
    rating: 4.7,
    reviews: 41,
  },
  {
    name: 'Curved Sectional Sofa',
    description: 'Stylish curved sectional sofa with premium upholstery. Creates a focal point in any room.',
    price: 39999,
    category: 'Sofa',
    image: '/images/h5.jpg',
    stock: 5,
    rating: 4.8,
    reviews: 56,
  },
  {
    name: 'Gaming Desk with RGB',
    description: 'Professional gaming desk with built-in RGB lighting. Perfect for streamers and gamers.',
    price: 12999,
    category: 'Desk',
    image: '/images/h6.jpg',
    stock: 11,
    rating: 4.5,
    reviews: 33,
  },
  {
    name: 'Chesterfield Sofa',
    description: 'Classic Chesterfield sofa with tufted design. Timeless elegance for your living room.',
    price: 29999,
    category: 'Sofa',
    image: '/images/h7.jpg',
    stock: 9,
    rating: 4.6,
    reviews: 44,
  },
  {
    name: 'Minimalist Dining Chair',
    description: 'Set of 4 minimalist dining chairs with clean lines. Perfect complement to any table.',
    price: 8999,
    category: 'Chair',
    image: '/images/h8.jpg',
    stock: 20,
    rating: 4.4,
    reviews: 29,
  },
  {
    name: 'Glass Top Center Table',
    description: 'Modern glass top center table with metal stand. Adds sophistication to living areas.',
    price: 6999,
    category: 'Table',
    image: '/images/d9.jpg',
    stock: 25,
    rating: 4.3,
    reviews: 21,
  },
  {
    name: 'Upholstered Bench',
    description: 'Elegant upholstered bench with storage. Perfect for bedside or entryway.',
    price: 9999,
    category: 'Bed',
    image: '/images/d10.jpg',
    stock: 17,
    rating: 4.5,
    reviews: 30,
  },
];

const seedDatabase = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    
    // Clear existing users
    await User.deleteMany({});

    // Insert new products
    const createdProducts = await Product.insertMany(products);

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@furniture.com',
      password: 'admin@123',
      phone: '9876543210',
      role: 'admin',
      isActive: true,
    });

    // Create sample customer user
    const customerUser = await User.create({
      name: 'John Customer',
      email: 'customer@example.com',
      password: 'customer@123',
      phone: '9123456789',
      role: 'user',
      isActive: true,
    });

    console.log(`${createdProducts.length} products seeded successfully with images!`);
    console.log(`✅ Admin user created: ${adminUser.email} (Password: admin@123)`);
    console.log(`✅ Customer user created: ${customerUser.email} (Password: customer@123)`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
