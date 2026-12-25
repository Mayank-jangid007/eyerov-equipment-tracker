"use client";
import {useEffect,useState} from "react"; import {io} from "socket.io-client";
type Item={id:number;name:string;type:string;status:string};
const STATUSES=["Available","In Use","Maintenance","Retired"];
export default function Home(){
 const [items,setItems]=useState<Item[]>([]); const [form,setForm]=useState({name:"",type:"",status:"Available"});
 const [edit,setEdit]=useState<Item|null>(null); const [activity,setActivity]=useState<any[]>([]); const [msg,setMsg]=useState("");
 async function load(){ const r=await fetch("/api/equipment"); if(r.status===401){location.href="/login";return;} setItems(await r.json()); const a=await fetch("/api/activity"); if(a.ok) setActivity(await a.json()); }
 useEffect(()=>{ load();
   // Live updates: any tab that changes data broadcasts to every other tab.
   const s=io(); s.on("equipment:changed",()=>load()); return ()=>{s.disconnect();}; },[]);
 async function submit(e:any){ e.preventDefault();
   const url=edit?`/api/equipment/${edit.id}`:"/api/equipment";
   const r=await fetch(url,{method:edit?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const d=await r.json(); if(!r.ok){setMsg(d.error);return;}
   setForm({name:"",type:"",status:"Available"}); setEdit(null); setMsg("Saved. All open tabs updated live."); load(); }
 async function remove(id:number){ await fetch(`/api/equipment/${id}`,{method:"DELETE"}); load(); }
 async function logout(){ await fetch("/api/auth/logout",{method:"POST"}); location.href="/login"; }
 const input={padding:10,borderRadius:8,border:"1px solid #334155",background:"#111827",color:"#fff"} as const;
 return <main style={{maxWidth:900,margin:"40px auto",padding:20}}>
  <div style={{display:"flex",justifyContent:"space-between"}}><h1>EyeROV Equipment Tracker</h1><button onClick={logout}>Logout</button></div>
  <p>Track equipment. Status changes appear live in every open tab.</p>
  <form onSubmit={submit} style={{display:"flex",gap:8,flexWrap:"wrap"}}>
   <input style={input} placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
   <input style={input} placeholder="Type" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} required/>
   <select style={input} value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
   <button>{edit?"Update":"Add"} equipment</button>{edit&&<button type="button" onClick={()=>setEdit(null)}>Cancel</button>}
  </form>{msg&&<p>{msg}</p>}
  <table style={{width:"100%",marginTop:24,borderCollapse:"collapse"}}><thead><tr><th align="left">Name</th><th align="left">Type</th><th align="left">Status</th><th/></tr></thead>
  <tbody>{items.map(i=><tr key={i.id} style={{borderTop:"1px solid #334155"}}><td>{i.name}</td><td>{i.type}</td>
   <td><select style={input} value={i.status} onChange={async e=>{await fetch(`/api/equipment/${i.id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...i,status:e.target.value})});load();}}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></td>
   <td><button onClick={()=>{setEdit(i);setForm(i);}}>Edit</button> <button onClick={()=>remove(i.id)}>Delete</button></td></tr>)}</tbody></table>
 <h2 style={{marginTop:32}}>Activity history</h2><ul>{activity.map(a=><li key={a.id}>{a.message} — {new Date(a.createdAt).toLocaleString()}</li>)}</ul></main>; }
