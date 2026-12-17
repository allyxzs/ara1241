# ARA 1241 · Consultor de Compras

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1241 · Consultor de Compras demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1241 logo" width="96" align="left">

**Un estetoscopio para tu flujo de compras: encuentra dónde se atascan los pedidos antes de que cuesten caro.**

ARA 1241 diagnostica cuellos de botella de compras desde tus pedidos: plazo frente a objetivo, carga de aprobaciones, pedidos con cotización única, urgencia y concentración en proveedores, resumidos en un índice de salud 0–100 con hallazgos y mejoras sugeridas. TypeScript en Node 22+ (type stripping nativo), cero dependencias.

<br clear="left">

![Captura de la interfaz](assets/print.png)

## Qué hace

- **Índice de salud (0–100)**: plazo, aprobaciones, competencia, urgencia y concentración, en bandas saludable/atención/tenso/crítico.
- **Hallazgos con evidencia**: cada cuello de botella nombrado con sus números (p. ej., proporción de cotización única, concentración en el mayor proveedor).
- **Mejoras sugeridas**: una recomendación concreta por hallazgo, más los pedidos más lentos para revisar primero.
- **Página de diagnóstico lila trilingüe**: interfaz completa EN (por defecto)/PT/ES con selector y preferencia guardada; el embudo de cuellos de botella se redibuja con tu diagnóstico y un control define el plazo objetivo.

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1241 demo
ARA 1241 Consultor de Compras — demo (pedidos ficticios) (2026-12-17)
Pedidos: 8 · Gasto total: 36600 · Plazo medio: 12.13d (target 10d)
Salud: 64.34/100 (watch) · approvals/order 3.25 · single-quote 37.5% · urgent 37.5%
Top supplier: Alpha Parts (64.21%)
Hallazgos:
  [medium] lead_time_above_target — 12.13d > 10d
  [medium] approval_bottleneck — 3.25 approvals/order
  [medium] single_quote_orders — 3/8 orders
  [high] urgent_orders — 3/8 orders
  [high] supplier_concentration — Alpha Parts 64.21% of spend
  [medium] most_orders_late — 4/8 above target
Recommendations: negotiate_lead_times_and_reorder_earlier, raise_auto_approval_limits_for_low_risk_orders, require_at_least_two_quotes_above_a_threshold, plan_demand_and_keep_safety_stock_for_critical_items, qualify_a_second_supplier_for_the_top_category, review_the_slowest_categories_first
```

Tus datos, con el mismo formato que [`exemplo/pedidos.json`](exemplo/pedidos.json):

```console
./bin/ara1241 diagnose exemplo/pedidos.json
```

## Cómo ejecutarlo

```console
./bin/ara1241 serve        # http://127.0.0.1:12410
./bin/ara1241 demo
./bin/ara1241 diagnose exemplo/pedidos.json
./bin/ara1241 grafico assets/grafico.svg
./bin/ara1241 --version
make check
```

Cero dependencias, solo biblioteca estándar. La página es trilingüe: inglés por defecto, selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## API

- `GET /` — interfaz web trilingüe
- `GET /api/health` → `{"ok":true,"agente":"ara1241","porta":12410}`
- `GET /api/demo` — resultado de la demo determinista en JSON
- `POST /api/diagnose` — diagnostica pedidos en JSON → índice de salud, hallazgos, recomendaciones

## Pruebas

Ejecuta `make check`: pruebas unitarias/de integración (incluidas claves i18n EN/PT/ES iguales, selector + `localStorage` y los tres README enlazados), diff del gráfico determinista, demo y comando principal sobre el archivo de ejemplo, todo sin conexión.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1`, sin cuenta, telemetría, CDN ni red externa, y tus datos nunca salen de esta máquina.

## Límites honestos

Solo diagnóstico operativo, **no es asesoramiento financiero**. El índice es una heurística sobre los pedidos aportados: no ve precios no cotizados, calidad, contratos, impuestos ni riesgo del proveedor. Verifica antes de renegociar o cambiar de proveedor.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Parte de la familia ARA (12xx — Trabajo, Negocios y Producción).
