# Matriz de riesgos — MiniModa
Riesgos de calidad basados en ISO/IEC 25010.

## 1. Riesgos propuestos por IA (10)
| # | Característica | Riesgo | ¿Vale? | Justificación |
|---|---|---|---|---|
| 1 | Adecuación funcional | Los filtros por edad, color o precio pueden devolver productos equivocados o vaciar el catálogo sin aviso. | Sí | Verificable mediante pruebas funcionales en la pestaña Tienda. |
| 2 | Adecuación funcional | El carrito o el checkout pueden calcular mal subtotales, envíos o permitir confirmar sin ítems válidos. | Sí | Comprobable al validar el resumen y el flujo de confirmación en checkout. |
| 3 | Eficiencia | Imágenes pesadas de productos sin compresión pueden demorar la carga inicial de la tienda en conexiones lentas. | Sí | Se puede comprobar seleccionando un producto y viendo qué tanto tarda en cargar. |
| 4 | Compatibilidad | Un componente de interfaz o filtro puede comportarse distinto entre Chrome, Edge o Firefox. | Sí | Verificable ejecutando el mismo recorrido en los navegadores nombrados. |
| 5 | Usabilidad | Mensajes de error ambiguos en formularios o checkout pueden confundir al usuario y cortar la compra. | Sí | Verificable revisando la claridad de las validaciones ante entradas inválidas en el checkout. |
| 6 | Fiabilidad | Recargar la página o perder conexión durante el carrito puede borrar la selección sin recuperación. | Sí | Comprobable agregando prendas y recargando la página. |
| 7 | Seguridad | Los campos de pago en el Checkout (número de tarjeta, vencimiento MM/AA y CVV) pueden no validar bien el formato ni mostrar avisos claros antes de confirmar la compra. | Sí | Verificable ingresando datos inválidos o vacíos en el formulario. |
| 8 | Seguridad | Cumplimiento de certificación ISO 9001 y auditoría física de almacén para el despacho de pedidos. | No | No aplica como prueba funcional en la aplicación web ni es verificable por una persona desde el navegador. |
| 9 | Mantenibilidad | Selectores frágiles o lógica mezclada en la UI pueden romper el checkout tras un cambio menor. | No | No es comprobable a simple vista en pruebas de caja negra sin acceso al código fuente. |
| 10 | Portabilidad | Tablas, modales o botones de compra pueden recortarse o superponerse en pantallas móviles angostas. | Sí | Verificable en un dispositivo móvil real. |

## 2. Riesgos propios (2)
- **Adecuación funcional:** El checkout permite confirmar una compra sin haber seleccionado un producto. — Evidencia: [checkout-compra-sin-productos.png](../evidence/checkout-compra-sin-productos.png)
- **Adecuación funcional:** El checkout permite hacer una compra usando los mismos datos pero cambiando el nombre del comprador. — Evidencia: [checkout-mismos-datos-otro-nombre.png](../evidence/checkout-mismos-datos-otro-nombre.png)

## Uso de IA
- La IA propone, yo verifico en la app y decido. Nunca le paso datos personales, claves ni información de clientes o de mi trabajo [docs/uso-de-ia.md](./uso-de-ia.md).
