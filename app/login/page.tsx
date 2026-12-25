"use client"; import {useState} from "react";
export default function Login(){ const [email,setEmail]=useState("admin@eyerov.local"); const [password,setPassword]=useState("admin123"); const [err,setErr]=useState("");
 async function go(e:any){e.preventDefault(); const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
  if(r.ok) location.href="/"; else setErr((await r.json()).error); }
 return <main style={{maxWidth:380,margin:"80px auto",padding:20}}><h1>Login</h1>
 <form onSubmit={go} style={{display:"grid",gap:10}}>
 <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
 <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
 <button>Login</button>{err&&<p>{err}</p>}<p>Demo: admin@eyerov.local / admin123</p></form></main>; }
