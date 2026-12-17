
export interface Order { id:string; supplier:string; category:string; value:number; leadDays:number; approvals:number; quotes:number; urgent?:boolean; status?:string }
export interface Input { orders:Order[]; targetLeadDays?:number }
const r2=(n:number)=>Math.round(n*100)/100;
export function diagnose(input:Input){
  if(!input||!Array.isArray(input.orders)||input.orders.length===0) throw new Error("orders must be a non-empty array");
  const target=input.targetLeadDays??10;
  if(!(target>0)) throw new Error("targetLeadDays must be positive");
  const o=input.orders;
  for(const x of o){ if(!x.id||!x.supplier) throw new Error("each order needs id and supplier");
    for(const k of ["value","leadDays","approvals","quotes"] as const) if(!(Number(x[k])>=0)) throw new Error(k+" must be >= 0 for "+x.id); }
  const n=o.length, total=o.reduce((s,x)=>s+x.value,0);
  const avgLead=r2(o.reduce((s,x)=>s+x.leadDays,0)/n);
  const avgApprovals=r2(o.reduce((s,x)=>s+x.approvals,0)/n);
  const single=o.filter(x=>x.quotes<=1), urgent=o.filter(x=>x.urgent), late=o.filter(x=>x.leadDays>target);
  const bySupplier=new Map<string,number>(); o.forEach(x=>bySupplier.set(x.supplier,(bySupplier.get(x.supplier)||0)+x.value));
  const top=[...bySupplier.entries()].sort((a,b)=>b[1]-a[1])[0];
  const concentration=total?r2(top[1]/total*100):0;
  const pct=(a:number)=>r2(a/n*100);
  // Health 0-100: lead time, approvals, competition, urgency, concentration.
  let score=100;
  score-=Math.min(30,Math.max(0,(avgLead-target))*2.2);
  score-=Math.min(20,Math.max(0,(avgApprovals-2))*6);
  score-=pct(single.length)*0.22; score-=pct(urgent.length)*0.18;
  score-=Math.max(0,concentration-40)*0.35;
  score=r2(Math.max(0,Math.min(100,score)));
  const band=score>=80?"healthy":score>=60?"watch":score>=40?"strained":"critical";
  const findings:{code:string;severity:string;evidence:string}[]=[];
  const add=(code:string,severity:string,evidence:string)=>findings.push({code,severity,evidence});
  if(avgLead>target) add("lead_time_above_target",avgLead>target*1.5?"high":"medium",avgLead+"d > "+target+"d");
  if(avgApprovals>3) add("approval_bottleneck",avgApprovals>4?"high":"medium",avgApprovals+" approvals/order");
  if(single.length) add("single_quote_orders",pct(single.length)>=40?"high":"medium",single.length+"/"+n+" orders");
  if(urgent.length) add("urgent_orders",pct(urgent.length)>=35?"high":"medium",urgent.length+"/"+n+" orders");
  if(concentration>50) add("supplier_concentration","high",top[0]+" "+concentration+"% of spend");
  if(late.length>=Math.ceil(n/2)) add("most_orders_late","medium",late.length+"/"+n+" above target");
  if(!findings.length) add("no_major_bottleneck","low","all indicators within target");
  const recommendations=findings.map(f=>({
    lead_time_above_target:"negotiate_lead_times_and_reorder_earlier",
    approval_bottleneck:"raise_auto_approval_limits_for_low_risk_orders",
    single_quote_orders:"require_at_least_two_quotes_above_a_threshold",
    urgent_orders:"plan_demand_and_keep_safety_stock_for_critical_items",
    supplier_concentration:"qualify_a_second_supplier_for_the_top_category",
    most_orders_late:"review_the_slowest_categories_first",
    no_major_bottleneck:"keep_monitoring_monthly"} as Record<string,string>)[f.code]);
  const slowest=[...o].sort((a,b)=>b.leadDays-a.leadDays).slice(0,3).map(x=>({id:x.id,supplier:x.supplier,leadDays:x.leadDays,approvals:x.approvals,quotes:x.quotes}));
  return {agent:"ara1241",referenceDate:"2026-12-17",orders:n,totalSpend:r2(total),avgLeadDays:avgLead,targetLeadDays:target,
    avgApprovals,singleQuotePct:pct(single.length),urgentPct:pct(urgent.length),latePct:pct(late.length),
    topSupplier:top[0],supplierConcentrationPct:concentration,healthScore:score,band,findings,recommendations,slowest};
}
export type Diagnosis=ReturnType<typeof diagnose>;
export const DEMO_INPUT:Input={"orders": [{"id": "PO-101", "supplier": "Alpha Parts", "category": "hardware", "value": 4200, "leadDays": 9, "approvals": 2, "quotes": 3, "urgent": false, "status": "delivered"}, {"id": "PO-102", "supplier": "Alpha Parts", "category": "hardware", "value": 6800, "leadDays": 18, "approvals": 5, "quotes": 1, "urgent": true, "status": "pending"}, {"id": "PO-103", "supplier": "Beta Office", "category": "office", "value": 900, "leadDays": 4, "approvals": 1, "quotes": 2, "urgent": false, "status": "delivered"}, {"id": "PO-104", "supplier": "Alpha Parts", "category": "services", "value": 12500, "leadDays": 26, "approvals": 6, "quotes": 1, "urgent": true, "status": "pending"}, {"id": "PO-105", "supplier": "Gamma Cloud", "category": "software", "value": 3100, "leadDays": 7, "approvals": 3, "quotes": 4, "urgent": false, "status": "delivered"}, {"id": "PO-106", "supplier": "Beta Office", "category": "office", "value": 1500, "leadDays": 12, "approvals": 4, "quotes": 1, "urgent": false, "status": "pending"}, {"id": "PO-107", "supplier": "Delta Logistics", "category": "logistics", "value": 5400, "leadDays": 15, "approvals": 3, "quotes": 2, "urgent": true, "status": "pending"}, {"id": "PO-108", "supplier": "Gamma Cloud", "category": "software", "value": 2200, "leadDays": 6, "approvals": 2, "quotes": 3, "urgent": false, "status": "delivered"}], "targetLeadDays": 10};
export function demo(){return diagnose(DEMO_INPUT);}
export function formatDemo(d:Diagnosis,lang="en"){
  const L:Record<string,Record<string,string>>={
   en:{t:"ARA 1241 Purchasing Consultant — demo (fictional orders)",orders:"Orders",spend:"Total spend",lead:"Avg lead",health:"Health",find:"Findings"},
   pt:{t:"ARA 1241 Consultor de Compras — demo (pedidos fictícios)",orders:"Pedidos",spend:"Gasto total",lead:"Prazo médio",health:"Saúde",find:"Achados"},
   es:{t:"ARA 1241 Consultor de Compras — demo (pedidos ficticios)",orders:"Pedidos",spend:"Gasto total",lead:"Plazo medio",health:"Salud",find:"Hallazgos"}};
  const s=L[lang]||L.en;
  return [s.t+" (2026-12-17)",s.orders+": "+d.orders+" · "+s.spend+": "+d.totalSpend+" · "+s.lead+": "+d.avgLeadDays+"d (target "+d.targetLeadDays+"d)",
   s.health+": "+d.healthScore+"/100 ("+d.band+") · approvals/order "+d.avgApprovals+" · single-quote "+d.singleQuotePct+"% · urgent "+d.urgentPct+"%",
   "Top supplier: "+d.topSupplier+" ("+d.supplierConcentrationPct+"%)",s.find+":",
   ...d.findings.map(f=>"  ["+f.severity+"] "+f.code+" — "+f.evidence),
   "Recommendations: "+d.recommendations.join(", ")].join("\n");
}
