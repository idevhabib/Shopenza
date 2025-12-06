import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  subcategory: String,
  gender: { type: String, enum: ['men','women','kids','unisex'], default: 'unisex' },
  tags: [String],
  images: [String],
  price: { type: Number, required: true },
  salePrice: Number,
  stock: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Product', productSchema);
