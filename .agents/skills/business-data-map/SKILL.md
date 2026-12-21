---
name: project-data-map
description: Genera mapas de datos, features y API del proyecto.
triggers: [business-data-map, mapa de datos, mapa de features, mapa de API, context map]
compatibility: [opencode, claude, codex]
---
# Business Data Map
Mapas visuales de datos, features y API.
Modos: data (entidades+relaciones), features (funcionalidades+dependencias), api (endpoints+contratos).
Output: .context/business/data-map.md, feature-map.md, api-map.md.
Reglas: nombres reales del código, incluir dependencias, marcar críticos (pagos/auth/datos sensibles).
