import React, {useEffect, useState} from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:5000/api';

export default function Home({ onOpen, onGoCategory }){
  const [products,setProducts] = useState([]);
  const [categories,setCategories] = useState([]);
  useEffect(()=>{
    fetch(API+'/products').then(r=>r.json()).then(setProducts).catch(console.error);
    fetch(API+'/categories').then(r=>r.json()).then(setCategories).catch(console.error);
  },[]);
  return (
    <div className="container">
      <header className="header"><h1>Shopenza</h1><div><button className="button" onClick={()=>window.location='/cart'}>Cart</button></div></header>
      <section style={{marginBottom:20}}>
        <h2>Categories</h2>
        <div style={{display:'flex',gap:10}}>
          {categories.map(c=> <button key={c._id} className="button" onClick={()=>onGoCategory(c.slug)}>{c.name}</button>)}
        </div>
      </section>
      <section>
        <h2>Featured</h2>
        <div className="grid">
          {products.map(p=>(
            <div key={p._id} className="card">
              <img src={p.images?.[0]||'/assets/placeholder.png'} alt="" style={{width:'100%',height:140,objectFit:'cover',borderRadius:4}} />
              <h3>{p.title}</h3>
              <p className="small">{p.subcategory} • {p.gender}</p>
              <p style={{fontWeight:700}}>${(p.salePrice||p.price).toFixed(2)}</p>
              <div style={{marginTop:8}}>
                <button className="button" onClick={()=>onOpen(p.slug)}>View</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
