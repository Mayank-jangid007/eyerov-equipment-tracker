import crypto from "crypto";
import { cookies } from "next/headers";
// Simple signed-cookie login for the bonus requirement (single demo user from env).
const secret = () => process.env.AUTH_SECRET || "dev-secret-change-me";
export function makeToken(email:string){ const body=Buffer.from(JSON.stringify({email,exp:Date.now()+86400000})).toString("base64url");
 const sig=crypto.createHmac("sha256",secret()).update(body).digest("base64url"); return `${body}.${sig}`; }
export async function currentUser(){ const t=(await cookies()).get("session")?.value; if(!t) return null;
 const [body,sig]=t.split("."); if(!body||!sig) return null;
 const good=crypto.createHmac("sha256",secret()).update(body).digest("base64url");
 if(!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(good))) return null;
 const data=JSON.parse(Buffer.from(body,"base64url").toString()); return data.exp>Date.now()?data:null; }
