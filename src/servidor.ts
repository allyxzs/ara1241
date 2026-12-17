
import { createServer } from "node:http";
import { demo, diagnose } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export function criarServidor(){
 return createServer((req,res)=>{
  const send=(code:number,type:string,body:string)=>{res.writeHead(code,{"Content-Type":type});res.end(body);};
  if(req.url==="/"&&req.method==="GET") return send(200,"text/html; charset=utf-8",PAGINA);
  if(req.url==="/api/health") return send(200,"application/json",JSON.stringify({ok:true,agente:"ara1241",porta:12410}));
  if(req.url==="/api/demo") return send(200,"application/json",JSON.stringify(demo()));
  if(req.url==="/api/diagnose"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{send(200,"application/json",JSON.stringify(diagnose(JSON.parse(b))));}catch(e){send(400,"application/json",JSON.stringify({error:String((e as Error).message||e)}));}});return;}
  send(404,"application/json",JSON.stringify({error:"not found"}));
 });
}
