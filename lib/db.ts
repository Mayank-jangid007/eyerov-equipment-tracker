// Small SQLite layer using Node's built-in driver. Tables match prisma/schema.prisma.
import { DatabaseSync } from "node:sqlite";
let _db:any; function getDb(){ if(_db) return _db; _db=new DatabaseSync(process.env.DB_FILE || "dev.db"); init(_db); return _db; } function init(db:any){
db.exec(`CREATE TABLE IF NOT EXISTS Equipment(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,type TEXT,status TEXT,createdAt TEXT DEFAULT CURRENT_TIMESTAMP,updatedAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS Activity(id INTEGER PRIMARY KEY AUTOINCREMENT,message TEXT,createdAt TEXT DEFAULT CURRENT_TIMESTAMP);`);
if ((db.prepare("SELECT COUNT(*) c FROM Equipment").get() as any).c === 0) {
  const ins=db.prepare("INSERT INTO Equipment(name,type,status) VALUES(?,?,?)");
  ins.run("ROV TUNA","Underwater Robot","Available"); ins.run("Sonar Unit A","Sensor","In Use"); ins.run("Camera Rig 2","Camera","Maintenance");
}
} const dbProxy={prepare:(q:string)=>getDb().prepare(q)}; const db=dbProxy as any;
export const equipment = {
  list: () => db.prepare("SELECT * FROM Equipment ORDER BY id").all(),
  create: (v:any) => { const r=db.prepare("INSERT INTO Equipment(name,type,status) VALUES(?,?,?)").run(v.name,v.type,v.status);
    return db.prepare("SELECT * FROM Equipment WHERE id=?").get(r.lastInsertRowid); },
  update: (id:number,v:any) => { const r=db.prepare("UPDATE Equipment SET name=?,type=?,status=?,updatedAt=CURRENT_TIMESTAMP WHERE id=?").run(v.name,v.type,v.status,id);
    return r.changes ? db.prepare("SELECT * FROM Equipment WHERE id=?").get(id) : null; },
  remove: (id:number) => { const row=db.prepare("SELECT * FROM Equipment WHERE id=?").get(id);
    if(row) db.prepare("DELETE FROM Equipment WHERE id=?").run(id); return row; },
};
export const activity = {
  list: () => db.prepare("SELECT * FROM Activity ORDER BY id DESC LIMIT 20").all(),
  add: (message:string) => db.prepare("INSERT INTO Activity(message) VALUES(?)").run(message),
};
