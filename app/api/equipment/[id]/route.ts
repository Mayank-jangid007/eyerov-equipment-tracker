import {NextResponse} from "next/server"; import {equipment,activity} from "@/lib/db";
import {currentUser} from "@/lib/auth"; import {emitEquipment} from "@/lib/socket";
// @ts-ignore
import {validateEquipment} from "@/lib/validate.js";
export async function PUT(req:Request,{params}:{params:Promise<{id:string}>}){
 if(!await currentUser()) return NextResponse.json({error:"Login required"},{status:401});
 const v=validateEquipment(await req.json()); if(v.error) return NextResponse.json({error:v.error},{status:400});
 const item:any=equipment.update(Number((await params).id),v.value);
 if(!item) return NextResponse.json({error:"Not found"},{status:404});
 activity.add(`Updated ${item.name} to ${item.status}`); emitEquipment("equipment:changed",item);
 return NextResponse.json(item); }
export async function DELETE(_:Request,{params}:{params:Promise<{id:string}>}){
 if(!await currentUser()) return NextResponse.json({error:"Login required"},{status:401});
 const item:any=equipment.remove(Number((await params).id));
 if(!item) return NextResponse.json({error:"Not found"},{status:404});
 activity.add(`Deleted ${item.name}`); emitEquipment("equipment:changed",item);
 return NextResponse.json({ok:true}); }
