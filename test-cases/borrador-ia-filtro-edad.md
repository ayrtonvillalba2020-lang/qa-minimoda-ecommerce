# Borrador IA — Casos de prueba: filtro Edad (Tienda MiniModa)

**Sitio:** https://minimoda-navy.vercel.app/tienda

| ID | Título | Pasos | Resultado esperado |
|----|--------|-------|--------------------|
| FE-01 | Filtrar por Bebé (0-2) muestra solo productos de esa edad | 1. Abrir https://minimoda-navy.vercel.app/tienda. 2. Localizar el filtro de edad. 3. Seleccionar la opción **Bebé (0-2)**. | El listado muestra únicamente productos con categoría/edad Bebé (0-2), por ejemplo *Body Manga Larga Estrellitas*, *Enterito de Algodón Nubes* y *Gorrito de Lana Osito*. No aparecen productos de Niño, Niña ni Pre-teen. |
| FE-02 | Filtrar por Niño (3-8) muestra solo productos de esa edad | 1. Estar en /tienda. 2. En el filtro de edad, seleccionar **Niño (3-8)**. | El listado muestra únicamente productos Niño (3-8), por ejemplo *Remera Dino Aventurero*, *Pantalón Cargo Explorador* y *Buzo con Capucha Cohete*. No aparecen productos Bebé, Niña ni Pre-teen. |
| FE-03 | Filtrar por Niña (3-8) muestra solo productos de esa edad | 1. Estar en /tienda. 2. En el filtro de edad, seleccionar **Niña (3-8)**. | El listado muestra únicamente productos Niña (3-8), por ejemplo *Vestido Floral Primavera* y *Pollera Plisada Arcoíris*. No aparecen productos Bebé, Niño ni Pre-teen. |
| FE-04 | Filtrar por Pre-teen (9-12) muestra solo productos de esa edad | 1. Estar en /tienda. 2. En el filtro de edad, seleccionar **Pre-teen (9-12)**. | El listado muestra únicamente productos Pre-teen (9-12), por ejemplo *Campera Rompeviento Deportiva*, *Jean Slim Urbano*, *Remera Estampada Skater* y *Conjunto Deportivo Comodín*. No aparecen productos de otras edades. |
| FE-05 | Cambiar de un filtro de edad a otro actualiza el listado | 1. Estar en /tienda. 2. Seleccionar **Bebé (0-2)** y verificar que solo hay productos bebé. 3. Cambiar el filtro a **Pre-teen (9-12)**. | Tras el cambio, desaparecen los productos Bebé (0-2) y el listado queda solo con productos Pre-teen (9-12). No se mezclan resultados de ambas edades. |
