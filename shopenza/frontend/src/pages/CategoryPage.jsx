import React, {useEffect, useState} from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:5000/api';
export default function CategoryPage({ slug, onOpen, onBack }){
  const [products,setProducts] = useState([]);
  useEffect(()=>{
    fetch(API+'/products?gender='+slug).then(r=>r.json()).then(setProducts).catch(console.error);
  },[slug]);
  return (
    <div className="container">
      <button className="button" onClick={onBack}>← Back</button>
      <h2 style={{marginTop:10, textTransform:'capitalize'}}>{slug}</h2>
      <div className="grid" style={{marginTop:12}}>
        {products.map(p=>(
          <div key={p._id} className="card">
            <img src={p.images?.[0]||'/assets/placeholder.png'} alt="" style={{width:'100%',height:120,objectFit:'cover',borderRadius:4}} />
            <h3>{p.title}</h3>
            <p className="small">{p.subcategory}</p>
            <p style={{fontWeight:700}}>${(p.salePrice||p.price).toFixed(2)}</p>
            <button className="button" onClick={()=>onOpen(p.slug)}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}
