# Capacidades del agente con MCP en MiniModa

- **Entorno:** Codex CLI + MCP de Playwright (`@playwright/mcp@latest`) sobre [MiniModa](https://minimoda-navy.vercel.app/).
- **Qué pudo hacer:** conectar herramientas MCP, recorrer la tienda, ubicar un producto con stock y agregarlo al carrito con evidencia en `evidencia/`.
- **Extra (MCP propio):** servidor `casos-de-prueba` con `crear_caso_prueba` y `listar_casos`, guardando `.md` en `casos/` con limpieza de nombre de archivo.
- **Tiempo estimado vs. manual:** más rápido para navegar y generar borradores base; requiere revisión humana de selectores, estados y detalles de negocio.
- **Límites observados:** dependencia del contexto/permisos de la sesión, posibles esperas de carga y necesidad de validar siempre el resultado final antes de subirlo.
