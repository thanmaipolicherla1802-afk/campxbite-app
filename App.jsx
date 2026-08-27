import {useEffect,useState} from "react";
import {Routes,Route,Link,useNavigate} from "react-router-dom";
import api from "./api";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import CanteenDashboard from "./pages/CanteenDashboard";

function Nav({cartCount,onCart}) {
 const nav=useNavigate();
 const user=JSON.parse(localStorage.getItem("user")||"null");
 function logout(){localStorage.clear();nav("/");location.reload();}
 return <nav><Link className="brand" to="/">Campus<span>Bitez</span> 🍔</Link>
 <div className="links"><Link to="/">Home</Link><Link to="/menu">Menu</Link>{user&&<Link to="/orders">My Orders</Link>}{user?.role==="canteen"&&<Link to="/canteen">Canteen</Link>}</div>
 <div className="nav-actions">{user?<><span className="welcome">Hi, {user.name}</span><button className="btn outline" onClick={logout}>Logout</button></>:<><Link className="btn outline" to="/login">Login</Link><Link className="btn primary" to="/register">Register</Link></>}<button className="btn primary" onClick={onCart}>🛒 {cartCount}</button></div></nav>
}
export default function App(){
 const [cart,setCart]=useState(JSON.parse(localStorage.getItem("cart")||"[]"));
 const [cartOpen,setCartOpen]=useState(false);
 useEffect(()=>localStorage.setItem("cart",JSON.stringify(cart)),[cart]);
 function add(food){setCart(c=>{const x=c.find(i=>i.id===food.id);return x?c.map(i=>i.id===food.id?{...i,quantity:i.quantity+1}:i):[...c,{...food,quantity:1}]});}
 function change(id,n){setCart(c=>c.map(i=>i.id===id?{...i,quantity:i.quantity+n}:i).filter(i=>i.quantity>0))}
 function clear(){setCart([]);setCartOpen(false);}
 const count=cart.reduce((s,i)=>s+i.quantity,0);
 return <><Nav cartCount={count} onCart={()=>setCartOpen(true)}/><Routes>
   <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu onAdd={add}/>}/>
   <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
   <Route path="/orders" element={<Orders/>}/><Route path="/canteen" element={<CanteenDashboard/>}/>
 </Routes>
 {cartOpen&&<Cart cart={cart} change={change} clear={clear} close={()=>setCartOpen(false)}/>}</>
}
function Cart({cart,change,clear,close}){
 const nav=useNavigate(),total=cart.reduce((s,i)=>s+i.price*i.quantity,0);
 return <div className="overlay"><aside className="drawer"><div className="row"><h2>Your Cart</h2><button className="close" onClick={close}>×</button></div>
 {cart.length?<>{cart.map(i=><div className="cart-row" key={i.id}><div><b>{i.name}</b><small>₹{i.price} each</small></div><div className="qty"><button onClick={()=>change(i.id,-1)}>−</button>{i.quantity}<button onClick={()=>change(i.id,1)}>+</button></div></div>)}<h3 className="total">Total <span>₹{total.toFixed(2)}</span></h3><button className="btn primary wide" onClick={()=>{close();nav("/orders")}}>Go to Orders / Checkout</button><button className="btn outline wide" onClick={clear}>Clear Cart</button></>:<p className="empty">Your cart is empty.</p>}</aside></div>
}