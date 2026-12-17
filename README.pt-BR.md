# ARA 1241 · Consultor de Compras

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1241 · Consultor de Compras demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1241 logo" width="96" align="left">

**Um estetoscópio para o seu fluxo de compras — ache onde os pedidos travam antes de custarem caro.**

O ARA 1241 diagnostica gargalos de compras a partir dos seus pedidos: prazo versus meta, carga de aprovações, pedidos com cotação única, urgência e concentração em fornecedores, resumidos num índice de saúde 0–100 com achados e melhorias sugeridas. TypeScript em Node 22+ (type stripping nativo), zero dependências.

<br clear="left">

![Print da interface](assets/print.png)

## O que faz

- **Índice de saúde (0–100)** — prazo, aprovações, concorrência, urgência e concentração, em faixas saudável/atenção/tenso/crítico.
- **Achados com evidência** — cada gargalo nomeado com seus números (ex.: parcela de cotação única, concentração no maior fornecedor).
- **Melhorias sugeridas** — uma recomendação concreta por achado, mais os pedidos mais lentos para revisar primeiro.
- **Página de diagnóstico lilás trilíngue** — interface completa EN (padrão)/PT/ES com seletor e preferência salva; o funil de gargalos redesenha com seu diagnóstico e um controle define o prazo-alvo.

![Gráfico gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1241 demo
ARA 1241 Consultor de Compras — demo (pedidos fictícios) (2026-12-17)
Pedidos: 8 · Gasto total: 36600 · Prazo médio: 12.13d (target 10d)
Saúde: 64.34/100 (watch) · approvals/order 3.25 · single-quote 37.5% · urgent 37.5%
Top supplier: Alpha Parts (64.21%)
Achados:
  [medium] lead_time_above_target — 12.13d > 10d
  [medium] approval_bottleneck — 3.25 approvals/order
  [medium] single_quote_orders — 3/8 orders
  [high] urgent_orders — 3/8 orders
  [high] supplier_concentration — Alpha Parts 64.21% of spend
  [medium] most_orders_late — 4/8 above target
Recommendations: negotiate_lead_times_and_reorder_earlier, raise_auto_approval_limits_for_low_risk_orders, require_at_least_two_quotes_above_a_threshold, plan_demand_and_keep_safety_stock_for_critical_items, qualify_a_second_supplier_for_the_top_category, review_the_slowest_categories_first
```

Seus dados, no mesmo formato de [`exemplo/pedidos.json`](exemplo/pedidos.json):

```console
./bin/ara1241 diagnose exemplo/pedidos.json
```

## Como rodar

```console
./bin/ara1241 serve        # http://127.0.0.1:12410
./bin/ara1241 demo
./bin/ara1241 diagnose exemplo/pedidos.json
./bin/ara1241 grafico assets/grafico.svg
./bin/ara1241 --version
make check
```

Zero dependências, só biblioteca padrão. A página é trilíngue: inglês padrão, seletor EN/PT/ES visível e preferência salva em `localStorage`.

## API

- `GET /` — interface web trilíngue
- `GET /api/health` → `{"ok":true,"agente":"ara1241","porta":12410}`
- `GET /api/demo` — resultado da demo determinística em JSON
- `POST /api/diagnose` — diagnostica pedidos em JSON → índice de saúde, achados, recomendações

## Testes

Rode `make check`: testes unitários/de integração (incluindo chaves i18n EN/PT/ES iguais, seletor + `localStorage` e os três READMEs linkados), diff do gráfico determinístico, demo e comando principal no arquivo de exemplo — tudo offline.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1`, sem conta, telemetria, CDN ou rede externa, e seus dados nunca saem desta máquina.

## Limites honestos

Diagnóstico operacional apenas, **não é aconselhamento financeiro**. O índice é uma heurística sobre os pedidos fornecidos — não vê preços não cotados, qualidade, contratos, impostos nem risco do fornecedor. Verifique antes de renegociar ou trocar de fornecedor.

## Licença

MIT — Copyright (c) 2026 allyxzs. Parte da família ARA (12xx — Trabalho, Negócios & Produção).
