
import test from "node:test"; import assert from "node:assert/strict";
import { demo, diagnose, formatDemo } from "../src/core.ts";
test("demo is deterministic and finds bottlenecks",()=>{const d=demo();assert.equal(d.orders,8);assert.ok(d.healthScore<80);assert.ok(d.findings.some(f=>f.code==="single_quote_orders"));assert.deepEqual(demo(),d);});
test("healthy orders score high",()=>{const d=diagnose({targetLeadDays:10,orders:[{id:"1",supplier:"A",category:"x",value:100,leadDays:5,approvals:1,quotes:3},{id:"2",supplier:"B",category:"y",value:100,leadDays:6,approvals:2,quotes:2}]});assert.ok(d.healthScore>=90);assert.equal(d.band,"healthy");});
test("concentration and urgency detected",()=>{const d=diagnose({orders:[{id:"1",supplier:"A",category:"x",value:900,leadDays:30,approvals:6,quotes:1,urgent:true},{id:"2",supplier:"B",category:"y",value:100,leadDays:30,approvals:6,quotes:1,urgent:true}]});assert.equal(d.supplierConcentrationPct,90);assert.ok(d.findings.some(f=>f.code==="supplier_concentration"));});
test("invalid input throws",()=>{assert.throws(()=>diagnose({orders:[]}));assert.throws(()=>diagnose({orders:[{id:"1",supplier:"A",category:"x",value:-1,leadDays:1,approvals:1,quotes:1}]}));});
test("demo formats in 3 languages",()=>{for(const l of ["en","pt","es"]) assert.ok(formatDemo(demo(),l).includes("1241"));assert.ok(formatDemo(demo(),"pt").includes("Consultor"));assert.ok(formatDemo(demo(),"es").includes("Consultor"));});
