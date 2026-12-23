# Plan de pruebas T2 — MiniModa

Aplicación bajo prueba: [MiniModa](https://minimoda-navy.vercel.app)

## Equipo principal (10 roles)
| Persona | Rol | Responsabilidad principal |
| :--- | :--- | :--- |
| Clara | Clienta | Idea y presupuesto |
| Andrés | Analista | Requisitos, historias de usuario y criterios de aceptación |
| Alicia | Arquitecta | Plano interno / arquitectura del sistema |
| Úrsula | UX/UI | Diseño visual y experiencia de uso |
| Fernando | Frontend | Interfaz web (HTML, CSS, JS / React / Next.js) |
| Maritza | Backend | Carrito, pagos, cuotas y base de datos |
| Marta | Mobile | Experiencia de compra desde el celular |
| Damián | DevOps / Release | Despliegue en staging y entornos |
| Quique | QA Tester | Reporte de bugs, re-testeo y cierre del ciclo |
| Pablo | Product Manager | Priorización y qué va primero según el negocio |

## Mapa por sección
| Elemento / Vista | Rol responsable | Qué probaría un QA |
| :--- | :--- | :--- |
| Catálogo y filtros | Úrsula, Fernando, Maritza | Que los filtros apliquen bien, tope de stock y prendas sin stock no se agreguen | 
| Carrito | Fernando, Maritza | Que los productos sumen/resten bien, respete stock y no deje avanzar vacío | 
| Checkout | Andrés, Fernando, Maritza, Úrsula | Que valide campos/tarjetas y no haga bypass | 
| Confirmación y Bandeja | Maritza | Que guarde la orden, envíe email y limpie el carrito | 
| Responsive / Mobile | Marta | Que no desborden formularios ni botones en celular | 

## Recorrido del bug «Pagar» por rol
- **Quique (QA Tester):** detecta y reporta el bug «Pagar» con evidencia.
- **Pablo (Product Manager):** revisa el reporte, define la prioridad y asigna el bug para su resolución.
- **Maritza (Backend):** investiga y corrige el fallo en el flujo de carrito y pagos.
- **Damián (DevOps):** despliega el fix en el entorno de pruebas/staging y avisa que está listo para validar.
- **Quique (QA):** re-prueba el botón Pagar en el entorno desplegado, confirma que funciona y cierra el bug.

## Alcance
- **Dentro del alcance:** catálogo, filtros, carrito y checkout usando datos/tarjetas de prueba.
- **Fuera del alcance:**  pruebas de carga, pagos reales y seguridad.

## Uso de la IA
La IA realiza borradores mientras que yo reviso y decido que está bien (ver [docs/uso-de-ia.md](./uso-de-ia.md)).
