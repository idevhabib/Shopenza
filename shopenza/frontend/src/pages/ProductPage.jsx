import React, {useEffect, useState} from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:5000/api';
export default function ProductPage({ slug, onBack }){
  const [product,setProduct] = useState(null);
  const [qty,setQty] = useState(1);
  useEffect(()=>{ fetch(API+'/products/'+slug).then(r=>r.json()).then(setProduct).catch(console.error); },[slug]);
  async function addToCart(){
    const cart = JSON.parse(localStorage.getItem('shopenza_cart')||'[]');
    cart.push({ productId: product._id, title:product.title, price:(product.salePrice||product.price), qty });
    localStorage.setItem('shopenza_cart', JSON.stringify(cart));
    window.location='/cart';
  }
  if(!product) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <button className="button" onClick={onBack}>← Back</button>
      <div style={{display:'flex',gap:20,marginTop:12}}>
        <img src={product.images?.[0]||'/assets/placeholder.png'} alt="" style={{width:360,height:360,objectFit:'cover',borderRadius:6}} />
        <div style={{flex:1}}>
          <h2>{product.title}</h2>
          <p className="small">{product.subcategory} • {product.gender}</p>
          <p style={{fontWeight:700,fontSize:20}}>${(product.salePrice||product.price).toFixed(2)}</p>
          <p className="small" style={{marginTop:8}}>{product.description}</p>
          <div style={{marginTop:12}}>
            <label>Qty</label>
            <input type="number" value={qty} min="1" max={product.stock} onChange={(e)=>setQty(Number(e.target.value))} style={{width:80,marginLeft:8}} />
          </div>
          <div style={{marginTop:12}}>
            <button className="button" onClick={addToCart}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
