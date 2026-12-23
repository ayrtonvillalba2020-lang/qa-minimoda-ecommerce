# Plan de pruebas T2 — MiniModa

Aplicación bajo prueba: [MiniModa](https://minimoda-navy.vercel.app)

## Equipo principal (7 roles)
| Persona | Rol | Responsabilidad principal |
| :--- | :--- | :--- |
| Clara | Clienta | Idea y presupuesto |
| Andrés | Analista | Requisitos, historias de usuario y criterios de aceptación |
| Alicia | Arquitecta | Plano interno / arquitectura del sistema |
| Úrsula | UX/UI | Diseño visual y experiencia de uso |
| Fernando | Frontend | Interfaz web (HTML, CSS, JS / React / Next.js) |
| Maritza | Backend | Carrito, pagos, cuotas y base de datos |
| Marta | Mobile | Experiencia de compra desde el celular |

## Mapa por sección
| Elemento / Vista | Rol responsable | Qué probaría un QA |
| :--- | :--- | :--- |
| Catálogo y filtros | Úrsula, Fernando, Maritza | Que los filtros apliquen bien, tope de stock y prendas sin stock no se agreguen | 
| Carrito | Fernando, Maritza | Que los productos sumen/resten bien, respete stock y no deje avanzar vacío | 
| Checkout | Andrés, Fernando, Maritza, Úrsula | Que valide campos/tarjetas y no haga bypass | 
| Confirmación y Bandeja | Maritza, Quique | Que guarde la orden, envíe email y limpie el carrito | 
| Responsive / Mobile | Marta | Que no desborden formularios ni botones en celular | 

## Recorrido del bug «Pagar» por rol
- **Clara (Clienta):** define negocio/alcance (demo vs. cobro real).
- **Andrés (Analista):** define criterios de aceptación de pago y validaciones.
- **Alicia (Arquitecta):** define límites de arquitectura entre UI, validación y órdenes.
- **Úrsula (UX/UI):** diseña estados del botón y mensajes de error/bypass.
- **Fernando (Frontend):** envía el formulario y muestra respuesta o bloqueo.
- **Maritza (Backend):** valida/procesa el pago y emite la orden.
- **Quique (QA Tester):** reporta el bug «Pagar», verifica el fix y cierra el ciclo.
- **Marta (Mobile):** valida el flujo en pantalla móvil.

## Flujo del bug «Pagar» en 5 pasos
```text
[1. Reporte]      Quique reporta el bug "Pagar"
       │
       ▼
[2. Asignación]    Se asigna el bug → Maritza lo toma
       │
       ▼
[3. En progreso]   Maritza corrige el problema
       │
       ▼
[4. Listo p/ test] Maritza avisa a Quique que ya está corregido
       │
       ▼
[5. Cierre]        Quique verifica que se corrigió y cierra el ciclo del bug
```
