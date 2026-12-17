
import type { Diagnosis } from "./core.ts";
export function grafico(d:Diagnosis):string{
 const bars:[string,number][]=[["Health score",d.healthScore],["Single-quote %",d.singleQuotePct],["Urgent %",d.urgentPct],["Supplier concentration %",d.supplierConcentrationPct],["Late %",d.latePct]];
 const rows=bars.map(([label,v],i)=>{const y=70+i*52;const w=Math.round(v*5.2);
  return `<text x="40" y="${y+16}" fill="#e9e4ff" font-family="sans-serif" font-size="15">${label}</text><rect x="40" y="${y+24}" width="520" height="16" rx="8" fill="#ffffff22"/><rect x="40" y="${y+24}" width="${w}" height="16" rx="8" fill="${i%2?"#f0abfc":"#c4b5fd"}"/><text x="575" y="${y+38}" fill="#e9e4ff" font-family="sans-serif" font-size="15">${v}</text>`;}).join("\n");
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" rx="24" fill="#171126"/><text x="40" y="42" fill="#f3efff" font-family="sans-serif" font-size="22" font-weight="bold">ARA 1241 · Purchasing diagnosis</text>\n${rows}\n</svg>\n`;
}
