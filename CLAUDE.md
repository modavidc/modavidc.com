# CLAUDE.md — Instrucciones del proyecto modavidc.com

## Copy y tono
- No usar guiones largos (—). Preferir coma, punto o conectores naturales (pero, sin embargo, y, porque).

## Agente de código
- El subagente `@web-engineer` (`.claude/agents/web-engineer.md`) es el que ejecuta cambios
  cuando Moisés trabaja vía su Chief of Staff. Nunca hace push ni merge.
- Flujo completo (Issue -> rama -> PR -> aprobación -> merge = deploy): `docs/ops/ai-workflow.md`.
