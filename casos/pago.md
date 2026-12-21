# Casos de prueba — Checkout MiniModa

| ID | Entrada | Esperado (confirmado en UI) |
| --- | --- | --- |
| PAGO-01 | Compra con datos sintéticos válidos (Nombre, Dirección, Email, país Argentina, tarjeta de prueba aprobada, vencimiento futuro, CVV 3 dígitos) y clic en Confirmar compra | Mensaje de compra confirmada + orden (Compra confirmada. Orden MM-... Envío a Argentina: $ 3.500. Te enviamos un email de confirmación (ver Bandeja).) |
| PAGO-OX | CVV 12 y enviar | Error de formato de CVV (El CVV debe tener 3 o 4 dígitos.) y permanencia en checkout |
