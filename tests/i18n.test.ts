
import test from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs"; import { I18N, PAGINA } from "../src/pagina.ts";
test("i18n keys equal in en/pt/es",()=>{const k=(l:string)=>Object.keys((I18N as any)[l]).sort();assert.deepEqual(k("pt"),k("en"));assert.deepEqual(k("es"),k("en"));});
test("page has selector, localStorage, english default",()=>{for(const s of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1241-lang"]) assert.ok(PAGINA.includes(s),s);});
test("three READMEs exist and cross-link",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const t=readFileSync(new URL("../"+f,import.meta.url),"utf8");assert.ok(t.includes("README.pt-BR.md")&&t.includes("README.es.md"),f);assert.ok(t.includes("assets/demo.gif"),f);}});
test("honest limits in all READMEs",()=>{const en=readFileSync(new URL("../README.md",import.meta.url),"utf8");const pt=readFileSync(new URL("../README.pt-BR.md",import.meta.url),"utf8");const es=readFileSync(new URL("../README.es.md",import.meta.url),"utf8");assert.match(en,/not financial advice/i);assert.match(pt,/não é aconselhamento financeiro/i);assert.match(es,/no es asesoramiento financiero/i);});
