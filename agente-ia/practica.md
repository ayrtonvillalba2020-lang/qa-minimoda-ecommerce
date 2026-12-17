# Práctica clase 01: casos del registro de MiniModa con IA

**Sitio:** https://minimoda-navy.vercel.app/registro

## 1. Preparación
- Navegador y fecha: Navegador web en escritorio, 17 de diciembre de 2026

## 2. Superficie elegida
- Elegí (chat o cowork): Chat
- Por qué: Para analizar el formulario de MiniModa y redactar casos de prueba en texto no hace falta usar una app de escritorio ni tocar archivos o terminal. El chat es directo, ágil para iterar y me permite revisar la respuesta mientras miro la página.

## 3. Preguntas a Gemini
| # | Pregunta | Respuesta (resumen) | ¿Acierto o error/invento? |
|---|----------|---------------------|---------------------------|
| 1 | ¿Qué campos pide el formulario de registro de https://minimoda-navy.vercel.app/registro? | Gemini respondió correctamente con los campos que pide el formulario (Nombre, Email, Contraseña, Confirmar Contraseña, Edad, País, Términos y condiciones).| Acierto.
| 2 | ¿Cuál es el largo mínimo de la contraseña y qué edad se permite? | también respondió correctamente que el largo mínimo de la contraseña es de 8 caracteres y la edad debe ser un número entero entre 13 y 120.| Acierto.
| 3 | ¿Qué pasa si no acepto los términos? | aparece el mensaje de validación *Debés aceptar los términos.* (y si hay otros campos sin completar o inválidos, también se muestra *Revisá los campos marcados.*), impidiendo que el registro se dé por válido sin marcar esa casilla.| Acierto.

- Un acierto: los campos a completar tienen un aviso como por ejemplo: "la contraseña es obligatoria" si se hace el registro sin completar los campos.
- Un error o invento: no encuentro errores o inventos en este caso.

## 4. Primer modo
- Superficie y modo: Chat
- Prompt de ejemplo:
  ```
  Sos QA. Vamos a probar el registro de https://minimoda-navy.vercel.app/registro
  Campos: nombre, email, contraseña, confirmar contraseña, edad, país y aceptar términos.
  1. Listá las reglas que se ven, los datos válidos e inválidos y los valores límite.
  2. Escribí 6 casos de prueba con: título, precondiciones, pasos con datos concretos,
     resultado esperado, prioridad (high/medium/low) y tipo (functional/negative/boundary).
  No inventes mensajes: si no sabés el texto exacto, marcalo "A VERIFICAR".
  ```
- Qué devolvió: reglas visibles de la página como: los campos del formulario, contraseña de 8 caracteres mínimo, edad permitida de 13 a 120, menú desplegable, aceptar términos y condiciones. también, una muestra de ejemplos de datos válidos e inválidos y 6 casos de prueba hechos tal cuál fueron pedidos.

## 5. Otra superficie: comparación en 3 líneas
1. Velocidad: ambas superficies respondieron rápido, aunque la superficie de escritorio entregó de entrada una tabla completa de reglas/límites y 6 casos estructurados en un solo bloque.
2. Calidad de los casos: la superficie de escritorio armó casos bien ordenados con datos concretos, prioridad, tipo y límites (`13`, `12`, `121`, `8` y `7` caracteres), aunque en el cuarto caso de prueba, puso el click antes de marcar los términos.
3. Cosas inventadas: respetó bastante la consigna de marcar "A VERIFICAR" en los textos exactos sin inventar mensajes de error, y solo asumió o dejó sin verificar algunos comportamientos de obligatoriedad/validación que no se veían explícitos.

## 6. Mis 3 mejores casos (cargados en Qase, proyecto MiniModa)
Formato del título: `Registro: <qué se prueba>`
Captura de la suite en Qase con tus casos: `evidencias/qase-suite-casos.png`

### Identificador: PM-1
Registro: Alta exitosa con datos válidos.
Condiciones Iniciales:  el usuario se encuentra en la página “registro” en la sección “crear cuenta”.
Pasos:
1.	Completar la casilla “Nombre” con “Jorge Iván Castro”.
2.	Completar la casilla “Email” con “Jorge2026@gmail.com”.
3.	Completar la casilla “Contraseña” con “casodeprueba”.
4.	Completar la casilla “Confirmar contraseña” con “casodeprueba”.
5.	Completar la casilla “Edad” con “26”.
6.	Completar la casilla “País” con “Argentina”.
7.	Hacer click en la casilla “Acepto los términos y condiciones”.
8.	Hacer click en el botón “Crear cuenta”.
Resultado Esperado: La página muestra un mensaje con el siguiente texto «¡Registro exitoso! Bienvenido/a a MiniModa, Jorge Iván Castro. Te enviamos un email de bienvenida (ver Bandeja).»
Prioridad: ALTA.
- Evidencia: ![Alta exitosa](evidencias/qase-MM-4-registro-alta-exitosa.png)

### Identificador: PM-2
Registro: Rechazar registro de usuario con mail de formato inválido.
Condiciones Iniciales: El usuario se encuentra en la página “registro” en la sección “crear cuenta” con el formulario listo para registrarse.
Pasos:
1.	Completar la casilla “Nombre” con “Jorge Iván Castro”.
2.	Completar la casilla “Email” con “.@a.r”.
3.	Completar la casilla “Contraseña” con “casodeprueba”.
4.	Completar la casilla “Confirmar contraseña” con “casodeprueba”.
5.	Completar la casilla “Edad” con “26”.
6.	Completar la casilla “País” con “Argentina”.
7.	Hacer click en la casilla “Acepto los términos y condiciones”.
8.	Hacer click en el botón “Crear cuenta”.
Resultado Esperado: La página no debería permitir el registro del usuario ni mostrar el mensaje de registro exitoso, y debería indicar que el email tiene un formato inválido.
Prioridad: ALTA.
- Evidencia: ![Email inválido](evidencias/qase-MM-2-email-invalido.png)

### Identificador: PM-3
Registro: verificar que no se pueda cambiar el nombre una vez ya registrado.
Condiciones Iniciales:El usuario completó el registro en "registro" y ve en pantalla el mensaje de registro exitoso con el nombre inicial.
Pasos:
1.	Ubicar la casilla "Nombre" en la sección "Crear cuenta".
2.	Modificar el nombre "Jorge Iván Castro" por el nombre "Pedro Morales".
3.	No recargar la página y hacer click en "Crear Cuenta".
4.	Observar el mensaje de bienvenida mostrado en pantalla y revisar la bandeja de entrada..
Resultado Esperado: el mensaje de bienvenida no debería cambiar y la página no debería permitir un registro nuevo con un mail que ya fue registrado.
Prioridad: ALTA.
- Evidencia: ![No cambiar nombre](evidencias/qase-MM-3-no-cambiar-nombre.png)

## 7. Mapa del harness
| Pieza | En lo que usé |
|-------|---------------|
| Modelo |Gemini|
| App | Navegador web en escritorio |
| Harness | Entorno/sesión de asistencia en el navegador que gestiona el contexto y herramientas |
| MCP | No utilicé un servidor MCP específico en esta práctica |
| Skill |No cargué una skill específica para esta sección |

## 8. Entrega
- Link repo: https://github.com/ayrtonvillalba2020-lang/qa-minimoda-ecommerce
