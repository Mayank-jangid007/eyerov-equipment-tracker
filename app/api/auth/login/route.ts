import {NextResponse} from "next/server"; import {makeToken} from "@/lib/auth";
export async function POST(req:Request){ const {email,password}=await req.json();
 if(email===(process.env.DEMO_EMAIL||"admin@eyerov.local") && password===(process.env.DEMO_PASSWORD||"admin123")){
  const r=NextResponse.json({ok:true}); r.cookies.set("session",makeToken(email),{httpOnly:true,path:"/",maxAge:86400}); return r; }
 return NextResponse.json({error:"Invalid email or password"},{status:401}); }
