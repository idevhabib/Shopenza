import Order from '../models/Order.js';
import Product from '../models/Product.js';

export async function createOrder(req,res){
  try{
    const { items } = req.body; // [{ productId, qty }]
    const ids = items.map(i=>i.productId);
    const products = await Product.find({_id:{$in:ids}});
    let total = 0;
    const orderItems = [];
    for(const it of items){
      const prod = products.find(p => String(p._id) === String(it.productId));
      if(!prod) return res.status(400).json({error:'Product missing'});
      if(prod.stock < it.qty) return res.status(400).json({error:`Insufficient stock for ${prod.title}`});
      total += (prod.salePrice || prod.price) * it.qty;
      orderItems.push({ productId:prod._id, title:prod.title, price:(prod.salePrice||prod.price), qty:it.qty });
    }
    // decrement stock
    for(const it of items){
      await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.qty }});
    }
    const order = await Order.create({ items:orderItems, total });
    res.json(order);
  }catch(e){ res.status(500).json({error:e.message}); }
}
