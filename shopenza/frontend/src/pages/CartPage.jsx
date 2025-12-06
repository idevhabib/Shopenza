import React, {useState} from 'react';
const API = import.meta.env.VITE_API || 'http://localhost:5000/api';
export default function CartPage({ onBack }){
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('shopenza_cart')||'[]'));
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);
  async function checkout(){
    const items = cart.map(i=>({ productId: i.productId, qty: i.qty }));
    const res = await fetch(API+'/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ items })});
    const data = await res.json();
    if(res.ok){
      alert('Order placed: '+data._id);
      localStorage.removeItem('shopenza_cart');
      window.location='/';
    } else {
      alert('Error: '+(data.error||'Unable to place order'));
    }
  }
  return (
    <div className="container">
      <button className="button" onClick={onBack}>← Continue shopping</button>
      <h2 style={{marginTop:10}}>Your Cart</h2>
      <div style={{marginTop:12}}>
        {cart.length===0 && <p className="small">Cart is empty</p>}
        {cart.map((c,idx)=>(
          <div key={idx} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <div>
              <div style={{fontWeight:700}}>{c.title}</div>
              <div className="small">${c.price} × {c.qty}</div>
            </div>
            <div>${(c.price * c.qty).toFixed(2)}</div>
          </div>
        ))}
        {cart.length>0 && (
          <div style={{marginTop:12}}>
            <div style={{fontWeight:700}}>Total: ${total.toFixed(2)}</div>
            <button className="button" onClick={checkout} style={{marginTop:8}}>Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}
