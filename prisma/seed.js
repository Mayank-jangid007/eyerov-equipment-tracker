const {PrismaClient}=require("@prisma/client"); const db=new PrismaClient();
async function main(){ await db.equipment.deleteMany(); await db.equipment.createMany({data:[
 {name:"ROV TUNA",type:"Underwater Robot",status:"Available"},
 {name:"Sonar Unit A",type:"Sensor",status:"In Use"},
 {name:"Camera Rig 2",type:"Camera",status:"Maintenance"}]}); }
main().finally(()=>db.$disconnect());
