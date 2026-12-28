# Flujo de trabajo con el Chief of Staff IA (Hermes)

Cómo se piden y aplican cambios de código en este sitio cuando Moisés
trabaja a través de su Chief of Staff (agente Hermes en Telegram), en
vez de tocar el código directamente.

## Roles

- **Chief of Staff (Hermes):** recibe el pedido en lenguaje natural,
  despacha al ingeniero, revisa su trabajo (diff, build, capturas),
  crea el Issue y el PR en GitHub, y es quien pide la aprobación final
  antes de cualquier merge.
- **Ingeniero (`@web-engineer`):** subagente de Claude Code CLI,
  definido en `.claude/agents/web-engineer.md`. Lee, escribe código,
  builda y testea localmente, commitea localmente. **Nunca** hace
  push, merge ni dispara workflows. No tiene navegador real: para
  evidencia visual, solo puede usar curl/archivos, no capturas de
  pantalla reales.
- **Moisés:** aprueba qué se mergea. Todo push a `main` dispara deploy
  automático (ver más abajo), así que esa aprobación es explícita,
  tarea por tarea.

## Por qué el push a `main` es un punto de control, no un detalle

`.github/workflows/deploy.yml` corre en cada push a `main`: entra por
SSH al servidor, hace `git reset --hard origin/main` y reconstruye con
Docker Compose. No hay CI que valide antes. **Push a `main` = deploy
a producción**, inmediato. Por eso nunca se pushea directo a `main`
sin aprobación explícita, y preferimos PR en vez de push directo.

## Flujo estándar para un cambio

1. Moisés describe el problema o pide la tarea (lenguaje natural).
2. El Chief of Staff diagnostica si hace falta (ej. verificar con
   `curl`/build qué está realmente roto, antes de adivinar), y abre
   un **Issue en GitHub** describiendo el problema, causa raíz y el
   plan de arreglo.
3. Se crea una rama (`fix/...`, `feat/...`) **desde `origin/main`**,
   no desde `main` local si éste tiene commits locales sueltos.
4. El Chief of Staff despacha a `@web-engineer` con una tarea acotada:
   qué arreglar, qué NO tocar, y que confirme con `pnpm build` antes
   de commitear. Scope estrecho; una tarea, un commit claro.
5. El Chief of Staff revisa el diff y el build por su cuenta (no solo
   confía en el reporte del subagente), y si hace falta evidencia
   visual (capturas, antes/después), la genera él mismo con su propia
   herramienta de navegador, el ingeniero no puede.
6. Se abre un **PR** contra `main` que cierra el Issue
   (`Closes #N`), con el antes/después si aplica.
7. Moisés aprueba el merge. Solo ahí se dispara el deploy.

## Qué puede y no puede tocar `@web-engineer`

Ver las reglas completas en `.claude/agents/web-engineer.md`. En
resumen: puede leer/escribir código, correr `pnpm build`, commitear
local. No puede pushear, mergear, tocar `.env`/secretos, ni tocar
archivos ya modificados sin commitear que no sean parte de la tarea.

## Lecciones de las primeras pruebas

- Si el pedido es de diseño (ej. "arregla el menú genérico"), el
  resultado puede ser un cambio de estilo fuerte y discutible, no solo
  una corrección técnica. Se trata como propuesta a revisar, con
  reversión fácil (`git revert`) si no convence.
- "Capturas de pantalla" las pide y genera el Chief de Staff, no el
  ingeniero: Claude Code CLI no tiene navegador real en este setup.
- Cuando el ingeniero reporta estar bloqueado por permisos (ej.
  intentó `rm` en vez de `git rm`, o necesitaba levantar un servidor),
  es la señal correcta: no se le da un bypass amplio, se ajusta el
  comando puntual y se repite.
