import Product from '../models/Product.js';

export async function listProducts(req, res){
  try{
    const { gender, category, q } = req.query;
    const filter = {};
    if(gender) filter.gender = gender;
    if(category) filter.subcategory = category;
    if(q) filter.title = { $regex: q, $options: 'i' };
    const products = await Product.find(filter).populate('category').limit(200);
    res.json(products);
  }catch(e){
    res.status(500).json({error:e.message});
  }
}

export async function getProductBySlug(req, res){
  try{
    const { slug } = req.params;
    const p = await Product.findOne({ slug }).populate('category');
    if(!p) return res.status(404).json({error:'Not found'});
    res.json(p);
  }catch(e){ res.status(500).json({error:e.message}); }
}

export async function createProduct(req, res){
  try{
    const body = req.body;
    const p = await Product.create(body);
    res.json(p);
  }catch(e){ res.status(500).json({error:e.message}); }
}
