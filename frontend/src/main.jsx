import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
function App(){
 const [products,setProducts]=useState([]); const [error,setError]=useState("");
 useEffect(()=>{fetch("/api/products").then(r=>{if(!r.ok)throw Error();return r.json()}).then(setProducts).catch(()=>setError("Could not load products"))},[]);
 return <main style={{fontFamily:"Arial",maxWidth:700,margin:"40px auto"}}><h1>EKS Microservice Demo</h1><p>React → Node.js → PostgreSQL</p>{error&&<p>{error}</p>}<ul>{products.map(p=><li key={p.id}>{p.name} — ${p.price}</li>)}</ul></main>
}
createRoot(document.getElementById("root")).render(<App/>);
