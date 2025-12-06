import Category from '../models/Category.js';

export async function listCategories(req,res){
  try{
    const cats = await Category.find().sort({name:1});
    res.json(cats);
  }catch(e){ res.status(500).json({error:e.message}); }
}

export async function createCategory(req,res){
  try{
    const c = await Category.create(req.body);
    res.json(c);
  }catch(e){ res.status(500).json({error:e.message}); }
}
