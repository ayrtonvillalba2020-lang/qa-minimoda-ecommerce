# Evaluación de Playwright MCP para MiniModa

**Fecha de revisión:** 2026-12-21  
**Alcance:** evaluación del servidor oficial `microsoft/playwright-mcp`; no se instaló ni ejecutó ese paquete como parte de esta revisión.

## Fuente, autor y versión

- **Repositorio oficial:** [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp).
- **Autor/publicador declarado:** Microsoft Corporation, según el `package.json` del repo ([fuente](https://github.com/microsoft/playwright-mcp/blob/main/package.json)).
- **Paquete:** `@playwright/mcp`, licencia Apache-2.0.
- **Versión revisada:** `0.0.88`, versión estable `latest` que muestran npm y el release de GitHub al revisar ([npm](https://www.npmjs.com/package/@playwright/mcp), [release v0.0.88](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.88)). El `package.json` del repositorio `main` también indicaba `0.0.88`.
- **Requisito:** Node.js 20 o posterior. En este entorno `node --version` informó `v26.15.1`; `npm --version` no se pudo comprobar mediante `npm` porque PowerShell bloquea `npm.ps1`. `npx.cmd --version` informó `11.21.3`.
- **A VERIFICAR:** que el artefacto publicado en npm corresponda byte por byte al código revisado en GitHub. La versión coincide, pero esta evaluación no comparó hashes ni provenance.

## Qué hace y qué no reemplaza

Es un servidor MCP que expone automatización de navegador basada en Playwright al cliente MCP. El README describe snapshots estructurados del árbol de accesibilidad y herramientas para explorar páginas. Permite observar la UI y operar el navegador durante una sesión.

No sustituye el runner Playwright Test de este repo (`npx playwright test`). El runner organiza tests y fixtures, assertions, proyectos de navegador, reintentos y reportes. MCP expone herramientas de navegador; no convierte por sí solo una exploración en una suite reproducible ni garantiza que una compra termine en el resultado esperado. La propia documentación compara MCP y CLI + skills y dice que MCP es útil para exploración e introspección, mientras CLI + skills puede convenir a agentes de código.

## Herramientas documentadas

Entre las herramientas del servidor aparecen:

- Navegación, atrás, pestañas y cierre del navegador.
- Snapshot de accesibilidad, búsqueda de nodos, captura de pantalla y lectura de consola.
- Click, hover, teclado, llenado de formularios, selección de opciones y manejo de diálogos.
- Lectura de solicitudes de red y sus partes.
- Evaluación de JavaScript en la página y ejecución de fragmentos Playwright; esta última está identificada como insegura/RCE-equivalente en el catálogo de herramientas.
- Herramientas de cookies y storage, incluido cargar o guardar estado de sesión; también carga de archivos.

La marca “read-only” varía según cada herramienta. Navegar, clicar, llenar campos y restaurar estado pueden cambiar la página o el estado del navegador. La lista completa y sus parámetros están en la sección [Tools del README oficial](https://github.com/microsoft/playwright-mcp#tools).

## Permisos, sesión, archivos, red y comandos

### Permisos observables en este entorno

- Este repo está habilitado para escritura; la tarea solo requiere crear este documento.
- Hay herramientas `mcp__playwright` disponibles ahora y su sesión muestra una pestaña en `https://minimoda-navy.vercel.app/checkout`. Eso prueba que el cliente actual puede interactuar con el checkout de demo.
- **A VERIFICAR:** no se expone desde esta sesión la configuración, origen del proceso MCP, versión ni permisos efectivos del servidor Playwright disponible. No atribuyo la herramienta ya conectada al paquete oficial `@playwright/mcp`.
- No se probó la instalación de otra instancia, no se inspeccionó una configuración local de Codex ni se otorgaron permisos adicionales.

### Archivos y sesión de navegador según la documentación oficial

- Por defecto, el acceso del servidor a archivos se limita a las raíces de workspace (o al directorio de trabajo si el cliente no anuncia raíces); la navegación `file://` está bloqueada. `--allow-unrestricted-file-access` amplía ese acceso y también permite `file://`; no se debe activar para esta prueba.
- Las capturas, snapshots y archivos pedidos explícitamente se pueden guardar en un directorio de salida. Las herramientas de storage pueden guardar cookies/localStorage a un JSON o cargarlo. **A VERIFICAR:** ubicación concreta de la caché npm y directorio de salida efectivos en esta máquina antes de instalar/ejecutar.
- El perfil persistente es el comportamiento documentado por defecto y conserva información de inicio de sesión. También se puede conectar a un navegador existente mediante extensión, usando sus pestañas y sesión autenticada.
- `--isolated` mantiene el perfil en memoria; al cerrar el navegador, se pierde ese estado. Para una prueba de demo no usar extensión, `--user-data-dir` persistente ni `--storage-state`.
- El servidor ofrece `--grant-permissions` para permisos del contexto del navegador, por ejemplo geolocalización o portapapeles. No se verificó la lista efectiva de permisos de una instalación porque no se instaló. No conceder permisos opcionales para MiniModa.

### Red y comandos

- El registro de un servidor MCP local de tipo stdio lanza un proceso local. El ejemplo recomendado para Codex en el README usa `codex mcp add playwright npx "@playwright/mcp@latest"`; el proceso termina ejecutando `npx` con el paquete del servidor.
- Si la versión no está en caché, `npx` necesita consultar el registro npm y descargar el paquete/dependencias. Al iniciar, el browser también necesita conectar con la demo de MiniModa para navegarla. **A VERIFICAR:** los límites de salida de red que aplicaría la configuración de esta máquina a un servidor nuevo.
- El README dice que `--allowed-origins` tiene por defecto acceso a todos los orígenes y advierte que no es una barrera de seguridad y no afecta redirecciones. `--blocked-origins` tampoco constituye por sí solo un límite de seguridad. No usar `--allowed-hosts '*'` ni confiar solo en allowlists del MCP para aislar red.
- El shell PowerShell de este entorno bloquea `npx.ps1`, aunque `npx.cmd` sí está disponible. Una invocación local tendría que usar el shim `.cmd` o ajustar la configuración del cliente para `npx.cmd` en Windows. No cambiaría la política global de PowerShell.

**Comando hipotético de prueba aislada y fijada a versión** (no ejecutado):

```powershell
npx.cmd -y @playwright/mcp@0.0.88 --isolated --headless
```

La configuración persistente de Codex que documenta el proyecto se guardaría fuera de este repo, en `~/.codex/config.toml`; no se creó ni se modificó. La invocación hipotética puede descargar y ejecutar código del paquete desde npm; la sesión podría hacer solicitudes a la demo. No usar `@latest` en una adopción estable sin revisar los cambios de versión.

## Tres beneficios para el checkout de demo

1. **Observar nombres y copy reales antes de automatizar.** El snapshot de accesibilidad puede confirmar labels como `CVV`, `Confirmar compra` y roles de resultado, que luego se reflejan en tests sin inventar selectores.
2. **Explorar pasos y validaciones de forma interactiva.** Permite rellenar datos sintéticos, probar CVV inválido y mirar mensajes, consola o solicitudes para entender el comportamiento del checkout.
3. **Depurar estados de UI con contexto persistente si se necesita.** Para sesiones exploratorias largas ayuda conservar la página y volver a inspeccionar el estado; la sesión persistente requiere manejo cuidadoso y no es necesaria para la prueba mínima propuesta.

## Tres riesgos y mitigaciones

1. **Una interacción puede enviar una compra de demo, escribir datos en la Bandeja o alterar estado del sitio.** Mitigar limitando acciones al checkout de demo, usando solo datos sintéticos, evitando pasos de compra salvo que sean parte explícita del caso y revisando el resultado; no dirigirlo a producción ni usar datos de pago reales.
2. **El perfil persistente o la extensión pueden exponer cookies, login y pestañas del navegador del usuario.** Mitigar con `--isolated --headless`, sin extensión ni archivos `storage-state`, y sin conceder permisos opcionales. Cerrar la instancia al terminar.
3. **`npx @playwright/mcp@latest` descarga código mutable y el navegador hace tráfico de red.** Mitigar fijando `@0.0.88`, revisar release y dependencias antes de actualizar, no usarlo con secretos y mantener control de red en el sistema/entorno. Las opciones allow/block del servidor no bastan como frontera de seguridad.

## Decisión

**No instalar por ahora.** La herramienta Playwright ya está disponible en esta sesión para observar el checkout, aunque su implementación y versión exactas están **A VERIFICAR**. El repo ya ejecuta pruebas con Playwright Test y MCP no las reemplaza. Para esta demo, añadir una instancia permanente con perfil persistente y paquete `@latest` agregaría acceso a navegador y dependencia de red sin una necesidad que no cubra la suite actual.

Si luego se necesita una prueba controlada de MCP, proponer primero la ejecución temporal con `@playwright/mcp@0.0.88 --isolated --headless`, revisar qué dependencias descarga y confirmar los límites de red y el directorio de salida. Esto no instala dependencias del repo ni cambia la configuración global de Codex.

## Fuentes

- [Repositorio y README oficial](https://github.com/microsoft/playwright-mcp) (incluye comparación MCP/CLI, configuración, opciones de aislamiento y catálogo de herramientas).
- [`package.json` oficial](https://github.com/microsoft/playwright-mcp/blob/main/package.json) (autor, versión declarada, requisito de Node y binario).
- [Release oficial v0.0.88](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.88).
- [Paquete `@playwright/mcp` en npm](https://www.npmjs.com/package/@playwright/mcp).
- [Documentación oficial de Playwright Test: reintentos](https://playwright.dev/docs/test-retries) y [assertions](https://playwright.dev/docs/test-assertions).
