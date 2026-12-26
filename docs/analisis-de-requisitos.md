# Análisis de requisitos
Filtrar productos por edad

Requisito original: "Como mamá quiero filtrar productos por edad".
Opciones reales del filtro (verificadas en /tienda el 2026-12-26):
Todas las edades, Bebé (0-2), Niño (3-8), Niña (3-8), Pre-teen (9-12).

## Hallazgos de la revisión
| Criterio | Problema | Tipo |
|---|---|---|
| Productos "relevantes" al filtrar por edad | No es un atributo observable en la tienda; depende de la etiqueta/segmento asignado | No testeable |
| "Se muestran bien todos los productos" | No especifica qué se considera correcto (cantidad total, sin error, filtro activo) | Ambiguo / No medible |
| Relación entre edad y talle (ej. talle 8) | El rango agrupa por segmento etario y no garantiza coincidencia 1:1 con el talle | Límite dudoso |
| "Responde rápido" | Falta un número medible de tiempo. | No medible |

## Historia corregida
Como mamá, quiero filtrar los productos de la tienda por rango de edad, para encontrar rápido ropa adecuada para mi hijo o hija.

Criterio 1
Dado que estoy en la tienda
Cuando selecciono "Niño (3-8)" en el filtro Edad
Entonces veo solo los productos enlazados a ese rango.

Criterio 2
Dado que apliqué un filtro de edad
Cuando vuelvo a "Todas las edades"
Entonces se muestran los 12 productos de la tienda.

## Preguntas abiertas para el analista
- ¿Los talles se corresponden directamente con el rango de edad del filtro, o existen umbrales mínimos y máximos por segmento que definan a partir de qué edad aparecen ciertos talles?
- ¿Existe un umbral de tiempo de respuesta esperado para el filtro?

## Uso de la IA
- Registro de uso de IA: [docs/uso-de-ia.md](uso-de-ia.md)
