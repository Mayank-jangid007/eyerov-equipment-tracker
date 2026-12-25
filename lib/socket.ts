// API routes call this after every write; server.js puts the Socket.IO
// instance on globalThis so all open tabs receive the change instantly.
export function emitEquipment(event:string, payload:unknown){
  const io=(globalThis as any).io; if(io) io.emit(event,payload);
}
