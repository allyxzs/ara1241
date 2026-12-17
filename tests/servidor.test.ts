
import test from "node:test"; import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health, demo, diagnose and page",async()=>{const s=criarServidor();await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));
 const port=(s.address() as any).port; const base="http://127.0.0.1:"+port;
 try{const h=await (await fetch(base+"/api/health")).json();assert.deepEqual(h,{ok:true,agente:"ara1241",porta:12410});
 const d=await (await fetch(base+"/api/demo")).json();assert.equal(d.agent,"ara1241");
 const p=await (await fetch(base+"/api/diagnose",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orders:[{id:"1",supplier:"A",category:"x",value:10,leadDays:5,approvals:1,quotes:2}]})})).json();assert.equal(p.orders,1);
 const page=await (await fetch(base+"/")).text();assert.ok(page.includes("Purchasing Consultant"));}
 finally{s.close();}});
