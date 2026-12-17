
import { readFileSync, writeFileSync } from "node:fs";
import { demo, diagnose, formatDemo } from "./core.ts";
import { grafico } from "./grafico.ts";
import { criarServidor } from "./servidor.ts";
const args=process.argv.slice(2); const cmd=args[0]||"demo";
const langIdx=args.indexOf("--lang"); const lang=langIdx>=0?args[langIdx+1]:"en";
if(cmd==="--version"||cmd==="version") console.log("ara1241 1.0.0");
else if(cmd==="demo") console.log(formatDemo(demo(),lang));
else if(cmd==="diagnose"){const file=args[1]; if(!file){console.error("usage: ara1241 diagnose <orders.json>");process.exit(2);}
  const d=diagnose(JSON.parse(readFileSync(file,"utf8"))); console.log(JSON.stringify(d,null,1));}
else if(cmd==="grafico"){const svg=grafico(demo()); if(args[1]) writeFileSync(args[1],svg); else process.stdout.write(svg);}
else if(cmd==="serve"){criarServidor().listen(12410,"127.0.0.1",()=>console.log("ARA 1241 at http://127.0.0.1:12410"));}
else {console.error("usage: ara1241 [demo|diagnose <file>|grafico [file]|serve|--version] [--lang en|pt|es]");process.exit(2);}
