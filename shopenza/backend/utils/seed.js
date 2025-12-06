import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

dotenv.config();
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/shopenza';

const sample = async () => {
  await mongoose.connect(MONGO);
  await Category.deleteMany({});
  await Product.deleteMany({});
  const men = await Category.create({ name:'Men', slug:'men' });
  const women = await Category.create({ name:'Women', slug:'women' });
  const kids = await Category.create({ name:'Kids', slug:'kids' });

  const p1 = await Product.create({
    title:'Men Classic T-Shirt',
    slug:'men-classic-tshirt',
    description:'Comfortable cotton t-shirt.',
    category: men._id,
    subcategory: 'garments',
    gender: 'men',
    tags:['tshirt','cotton'],
    images: ['/assets/tshirt1.jpg'],
    price: 18.99,
    salePrice: 14.99,
    stock: 50
  });

  const p2 = await Product.create({
    title:'Women Daily Moisturizer',
    slug:'women-daily-moisturizer',
    description:'Lightweight hydrating moisturizer.',
    category: women._id,
    subcategory: 'cosmetics',
    gender: 'women',
    tags:['skincare','moisturizer'],
    images: ['/assets/cream1.jpg'],
    price: 12.5,
    stock: 80
  });

  const p3 = await Product.create({
    title:'Kids Colorful Sneakers',
    slug:'kids-color-sneakers',
    description:'Durable and fun sneakers for kids.',
    category: kids._id,
    subcategory: 'footwear',
    gender: 'kids',
    tags:['sneakers','kids'],
    images: ['/assets/sneaker1.jpg'],
    price: 24.0,
    stock: 30
  });

  console.log('Seeded sample data');
  process.exit(0);
};

sample().catch(e=>console.error(e));
