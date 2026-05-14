const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: null },
    category: {
      type: String,
      required: true,
      enum: ['electronics', 'clothing', 'home-outdoor', 'cameras', 'other'],
      default: 'other',
    },
    image: { type: String, required: true },
    description: { type: String, default: '' },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 10 },
    orders: { type: Number, default: 0 },
    shipping: { type: String, default: 'Free Shipping' },
    brand: { type: String, default: '' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Text index for search
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema, 'ecommerce');
