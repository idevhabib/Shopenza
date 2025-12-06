import React, {useEffect, useState} from 'react';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';

const API = import.meta.env.VITE_API || 'http://localhost:5000/api';

export default function App(){
  const [route, setRoute] = useState(window.location.pathname);
  useEffect(()=>{
    const onPop = ()=> setRoute(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return ()=> window.removeEventListener('popstate', onPop);
  },[]);
  const go = (path)=>{ window.history.pushState({},'',path); setRoute(path); };
  if(route.startsWith('/category/')) return <CategoryPage slug={route.replace('/category/','')} onOpen={(s)=>go('/product/'+s)} onBack={()=>go('/')} />;
  if(route.startsWith('/product/')) return <ProductPage slug={route.replace('/product/','')} onBack={()=>go('/')} />;
  if(route === '/cart') return <CartPage onBack={()=>go('/')} />;
  return <Home onOpen={(slug)=>go('/product/'+slug)} onGoCategory={(s)=>go('/category/'+s)} />;
}
