// Custom server: Next.js + Socket.IO on one port, so live updates work
// in dev, production and Docker with no extra service.
const {createServer}=require("http"); const next=require("next"); const {Server}=require("socket.io");
const port=process.env.PORT||3000; const app=next({dev:process.env.NODE_ENV!=="production"});
const handle=app.getRequestHandler();
app.prepare().then(()=>{ const server=createServer(handle);
 const io=new Server(server); globalThis.io=io;
 io.on("connection",s=>s.emit("connected",{ok:true}));
 server.listen(port,()=>console.log(`Ready on http://localhost:${port}`)); });
