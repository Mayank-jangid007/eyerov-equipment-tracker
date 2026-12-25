import {NextResponse} from "next/server"; import {equipment,activity} from "@/lib/db"; import {currentUser} from "@/lib/auth";
export async function GET(){ if(!await currentUser()) return NextResponse.json({error:"Login required"},{status:401});
 return NextResponse.json(activity.list()); }
