require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  // Electronics
  {
    name: 'GoPro HERO6 4K Action Camera',
    price: 99.50,
    oldPrice: 128.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400',
    description: 'Capture every adventure in stunning 4K. Waterproof, stabilized, and built for action.',
    stock: 45,
    rating: 7.5,
    orders: 154,
    shipping: 'Free Shipping',
    brand: 'GoPro',
    featured: true,
  },
  {
    name: 'Sony Alpha A7 III Mirrorless Camera',
    price: 1999.00,
    oldPrice: 2299.00,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    description: 'Full-frame sensor, 693 phase-detect AF points, 10fps burst shooting.',
    stock: 12,
    rating: 9.0,
    orders: 78,
    shipping: 'Free Shipping',
    brand: 'Sony',
    featured: true,
  },
  {
    name: 'Apple MacBook Pro 14-inch M3',
    price: 1599.00,
    oldPrice: 1799.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    description: 'Supercharged by M3 chip. Up to 22 hours battery, Liquid Retina XDR display.',
    stock: 20,
    rating: 9.5,
    orders: 210,
    shipping: 'Free Shipping',
    brand: 'Apple',
    featured: true,
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199.00,
    oldPrice: 1299.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    description: '200MP camera, titanium build, built-in S Pen, AI-powered features.',
    stock: 35,
    rating: 8.8,
    orders: 322,
    shipping: 'Free Shipping',
    brand: 'Samsung',
    featured: true,
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    price: 279.00,
    oldPrice: 349.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Industry-leading noise cancellation, 30hr battery, crystal clear call quality.',
    stock: 60,
    rating: 9.2,
    orders: 445,
    shipping: 'Free Shipping',
    brand: 'Sony',
    featured: false,
  },
  {
    name: 'Apple Watch Series 9',
    price: 399.00,
    oldPrice: 449.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    description: 'Advanced health sensors, crash detection, double tap gesture, brighter display.',
    stock: 80,
    rating: 8.7,
    orders: 567,
    shipping: 'Free Shipping',
    brand: 'Apple',
    featured: true,
  },
  {
    name: 'Canon EOS R50 Mirrorless Camera',
    price: 679.00,
    oldPrice: 799.00,
    category: 'cameras',
    image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400',
    description: 'Compact mirrorless, 24.2MP, 4K video, dual pixel autofocus.',
    stock: 18,
    rating: 8.0,
    orders: 95,
    shipping: 'Free Shipping',
    brand: 'Canon',
    featured: false,
  },
  {
    name: 'Logitech MX Master 3S Mouse',
    price: 99.99,
    oldPrice: 119.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    description: '8K DPI sensor, ultra-fast MagSpeed scroll, ergonomic design, silent clicks.',
    stock: 120,
    rating: 8.5,
    orders: 880,
    shipping: 'Free Shipping',
    brand: 'Logitech',
    featured: false,
  },

  // Home & Outdoor
  {
    name: 'Modern Ergonomic Sofa Chair',
    price: 259.00,
    oldPrice: 320.00,
    category: 'home-outdoor',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400',
    description: 'Premium fabric, foam cushioning, solid wood frame. Perfect for living rooms.',
    stock: 15,
    rating: 8.1,
    orders: 112,
    shipping: 'Free Shipping',
    brand: 'HomeComfort',
    featured: true,
  },
  {
    name: 'Ceramic Kitchen Dishes Set (12pc)',
    price: 49.99,
    oldPrice: 69.99,
    category: 'home-outdoor',
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    description: 'Dishwasher safe, microwave safe, chip-resistant glaze. Elegant white design.',
    stock: 50,
    rating: 7.8,
    orders: 234,
    shipping: 'Free Shipping',
    brand: 'KitchenPlus',
    featured: false,
  },
  {
    name: 'KitchenAid Stand Mixer 5.5 Qt',
    price: 449.00,
    oldPrice: 549.00,
    category: 'home-outdoor',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    description: '10-speed motor, tilt-head design, includes dough hook, wire whip & flat beater.',
    stock: 22,
    rating: 9.0,
    orders: 389,
    shipping: 'Free Shipping',
    brand: 'KitchenAid',
    featured: true,
  },
  {
    name: 'Nespresso Vertuo Coffee Maker',
    price: 159.00,
    oldPrice: 199.00,
    category: 'home-outdoor',
    image: 'https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400',
    description: 'Centrifusion technology, 5 cup sizes, 60s heat up time, automatic capsule ejection.',
    stock: 40,
    rating: 8.6,
    orders: 520,
    shipping: 'Free Shipping',
    brand: 'Nespresso',
    featured: false,
  },
  {
    name: 'Ninja BL610 Professional Blender',
    price: 89.00,
    oldPrice: 119.00,
    category: 'home-outdoor',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400',
    description: '1000-watt motor, 72oz pitcher, crush ice, Total Crushing Technology.',
    stock: 65,
    rating: 8.3,
    orders: 670,
    shipping: 'Free Shipping',
    brand: 'Ninja',
    featured: false,
  },

  // Clothing
  {
    name: 'Mens Long Sleeve T-Shirt Cotton Slim',
    price: 19.99,
    oldPrice: 34.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
    description: 'Premium cotton blend, breathable fabric, slim fit, available in multiple colors.',
    stock: 200,
    rating: 7.4,
    orders: 1200,
    shipping: 'Free Shipping',
    brand: 'FashionMen',
    featured: false,
  },
  {
    name: 'Classic Denim Jeans Men Blue',
    price: 39.99,
    oldPrice: 59.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    description: 'Straight-cut denim, 98% cotton, comfortable stretch, five-pocket styling.',
    stock: 150,
    rating: 7.9,
    orders: 890,
    shipping: 'Free Shipping',
    brand: 'DenimCo',
    featured: false,
  },
  {
    name: 'Brown Winter Coat Medium Size',
    price: 89.00,
    oldPrice: 129.00,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400',
    description: 'Warm wool blend, tailored fit, hidden buttons, inner lining, windproof.',
    stock: 45,
    rating: 8.2,
    orders: 340,
    shipping: 'Free Shipping',
    brand: 'WinterStyle',
    featured: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Cleared existing products and users');

    // Seed products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@ecommerce.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log(`✅ Created admin: ${admin.email} / password: admin123`);

    // Create test user
    const testUser = await User.create({
      name: 'Test User',
      email: 'user@ecommerce.com',
      password: 'user123',
      role: 'user',
    });
    console.log(`✅ Created test user: ${testUser.email} / password: user123`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDB();
