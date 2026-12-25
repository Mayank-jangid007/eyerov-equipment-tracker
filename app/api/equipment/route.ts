import {NextResponse} from "next/server"; import {equipment,activity} from "@/lib/db";
import {currentUser} from "@/lib/auth"; import {emitEquipment} from "@/lib/socket";
// @ts-ignore plain JS shared with tests
import {validateEquipment} from "@/lib/validate.js";
export async function GET(){ if(!await currentUser()) return NextResponse.json({error:"Login required"},{status:401});
 return NextResponse.json(equipment.list()); }
export async function POST(req:Request){ if(!await currentUser()) return NextResponse.json({error:"Login required"},{status:401});
 const v=validateEquipment(await req.json()); if(v.error) return NextResponse.json({error:v.error},{status:400});
 const item:any=equipment.create(v.value); activity.add(`Added ${item.name} (${item.status})`); emitEquipment("equipment:changed",item);
 return NextResponse.json(item,{status:201}); }
