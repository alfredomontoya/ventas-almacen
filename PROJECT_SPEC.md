# PROJECT_SPEC.md

Especificación funcional del **Sistema Integral de Ventas y Almacén de Llantas**.

Las reglas operativas, stack, convenciones, flujo de trabajo, uso obligatorio de `modern-web-guidance`, checkpoints y Definition of Done están en `AGENTS.md`. Este documento describe **qué** debe construirse.

---

## 1. Alcance

Sistema web para una empresa dedicada a la comercialización de llantas para:

- Automóviles, jeeps, vagonetas, camionetas, camiones, buses.
- Tractores, maquinaria agrícola, maquinaria pesada y otros vehículos.

Debe administrar: productos, inventarios, compras, ventas, clientes, empleados, servicios automotrices, créditos y pagos de cuotas.

No es un prototipo visual: requiere persistencia real, validaciones, relaciones, transacciones, autorización y auditoría.

---

## 2. Sitio público

Página institucional con:

- Logotipo, nombre comercial y menú de navegación.
- Descripción de la empresa, “Quiénes somos”, misión y visión.
- Catálogo de productos destacados y servicios ofrecidos.
- Dirección, teléfonos, correo, redes sociales.
- Botón de acceso al sistema.

Diseño moderno, profesional e institucional, consistente con el panel.

---

## 3. Panel administrativo

Tras autenticarse:

- Dashboard.
- Sidebar lateral plegable y adaptable a móvil.
- Encabezado superior con perfil, notificaciones, selector de tema y acciones rápidas.
- Área principal de contenido, breadcrumbs y pie de página.
- Buscador global cuando corresponda.

Las opciones no autorizadas se ocultan en el menú, pero la validación definitiva siempre ocurre en backend.

---

## 4. Dashboard

Tarjetas con datos reales de base de datos:

- Ventas del día, del mes y total de ingresos.
- Total de egresos.
- Cantidad de productos, stock bajo y agotados.
- Clientes registrados.
- Créditos pendientes, cuotas vencidas y cuentas por cobrar.

Gráficos:

- Ventas por día y ventas mensuales.
- Productos más vendidos.
- Ventas por categoría.
- Comparación de ingresos y egresos.

Filtros por fecha. Los indicadores se calculan en consultas optimizadas, no con datos hardcodeados.

---

## 5. Categorías y subcategorías

CRUD completo.

Campos: nombre, descripción, imagen, activo, fecha de creación y modificación.

- Subcategorías asociadas a una categoría principal.
- Ejemplo: Llantas → Automóviles, Camionetas, Jeeps, Camiones, Buses, Tractores, Maquinaria pesada.
- Se admiten múltiples niveles si el modelo lo justifica.
- Mostrar imágenes en listados y formularios.
- Búsqueda, filtros, paginación y validaciones.

---

## 6. Productos

Gestión integral.

Campos generales:

- Código interno, SKU, código de barras opcional.
- Nombre, descripción, categoría, subcategoría, marca, modelo, medida.
- Tipo de producto, unidad de medida.
- Precio de compra y precio de venta.
- Stock mínimo.
- Stock actual calculado a partir de movimientos de inventario.
- Activo/inactivo.

Atributos técnicos para llantas:

- Ancho, perfil, diámetro del aro.
- Índice de carga e índice de velocidad.
- Tipo de construcción, tipo de terreno, aplicación o tipo de vehículo.
- Marca, modelo e información DOT cuando corresponda.

Ejemplo de medida: `205/55 R16`.

### Imágenes

- Carga múltiple con vista previa.
- Imagen principal y orden configurable.
- Eliminación individual.
- Almacenamiento vía Laravel Storage.
- Validación de formatos y tamaños.
- Visualización en catálogo y detalle.

---

## 7. Combos y paquetes

- Nombre, descripción, imagen, estado activo/inactivo.
- Productos componentes con cantidad por producto.
- Precio individual de referencia, precio total del combo y descuento aplicado.
- Cálculo automático del precio de componentes y del ahorro.

**Regla crítica:** al vender un combo se descuenta el inventario de cada componente. El combo no es un producto independiente con stock propio, salvo decisión documentada y justificada.

---

## 8. Servicios automotrices

Servicios iniciales: cambio de llantas, alineación, balanceo, montaje, desmontaje, reparación de llantas y otros configurables.

Campos: nombre, descripción, precio, duración estimada y activo/inactivo.

- Pueden agregarse a una venta junto con productos.
- Permitir observaciones y empleado responsable.

---

## 9. Clientes

CRUD completo.

Campos: tipo de documento, CI, NIT, nombre o razón social, dirección, teléfono, correo, fotografía, observaciones y activo/inactivo.

- Personas naturales y empresas.
- Búsqueda por CI, NIT, nombre, razón social y teléfono.
- Historial de compras y créditos.

---

## 10. Proveedores

Campos: nombre o razón social, NIT, dirección, teléfono, correo, persona de contacto, observaciones y activo/inactivo.

- Historial de compras.
- Productos suministrados.

---

## 11. Compras

- Selección de proveedor.
- Productos, cantidades y precios de compra.
- Descuentos, subtotal y total.
- Fecha de compra, número de factura o documento y observaciones.
- Estados de compra y prevención de duplicados de movimientos.

Al confirmar: incrementar inventario y registrar movimientos de entrada dentro de una transacción.

---

## 12. Almacén e inventarios

- Existencias actuales, entradas, salidas y ajustes.
- Transferencias entre almacenes (modelo preparado desde el inicio con un almacén por defecto).
- Kardex por producto e historial de movimientos.
- Stock mínimo y alertas de stock bajo/agotado.

Cada movimiento registra: producto, tipo, cantidad, stock anterior, stock resultante, costo unitario cuando corresponda, motivo, usuario responsable, fecha y documento de referencia.

**El stock nunca se edita directamente en un formulario.** Toda modificación ocurre mediante movimientos.

Concurrencia: transacción + `lockForUpdate()` sobre producto/inventario + verificación de stock dentro de la transacción.

---

## 13. Ventas (POS)

Pantalla rápida e intuitiva.

### Búsqueda de productos

Por nombre, código, SKU, código de barras, marca, medida y categoría.

Resultados con imagen, nombre, marca, medida, precio y stock disponible.

### Detalle

Tabla con producto, cantidad, precio unitario, descuento, subtotal y acciones de edición/eliminación.

Totales: subtotal, descuento, total, importe recibido y cambio.

- Servicios automotrices en el mismo detalle.
- Cliente opcional: consumidor final por defecto.

### Formas de pago

1. Efectivo.
2. QR.
3. Pago mixto (efectivo + QR).

Para QR: mostrar código configurado, registrar importe, referencia/identificador y estado, y exigir confirmación de usuario autorizado. **Mostrar el QR no significa que el pago se realizó.** Preparar la arquitectura para futuras APIs bancarias o proveedores bolivianos.

### Confirmación

En una sola transacción:

- Cabecera, detalles y pagos.
- Descuento de inventario y movimientos de salida.
- Actualización de saldos.
- Comprobante de venta imprimible/descargable en PDF.

---

## 14. Ventas a crédito

Al vender, seleccionar contado o crédito.

Datos del crédito: cliente, cuota inicial, número de meses, porcentaje de interés mensual, fecha de primera cuota, frecuencia y observaciones.

### Cálculo

- Tasa inicial configurable: **3% mensual**.
- Método predeterminado: **amortización francesa** con cuotas fijas sobre saldo pendiente.
- Tasa y método configurables en parámetros del sistema.

Mostrar antes de confirmar: precio de contado, importe financiado, tasa, número de cuotas, total de intereses, total a pagar, importe de cada cuota y fecha de vencimiento.

Fórmula:

```text
C = P × [i × (1 + i)^n] / [(1 + i)^n - 1]
```

Donde `C` = cuota, `P` = capital, `i` = tasa mensual, `n` = número de cuotas.

- Si `i = 0`: `C = P / n`.
- Montos redondeados a 2 decimales.
- La última cuota absorbe la diferencia de redondeo.

### Gestión de créditos

Listado con cliente, número, fecha, capital, tasa, cuotas, total, total pagado, saldo, próximo vencimiento y estado.

Estados: Pendiente, Vigente, Cancelado, Vencido, Anulado.

### Cuotas

Cronograma con número, vencimiento, capital, interés, importe total, pagado, saldo y estado.

Pagos: completo, parcial, adelanto de cuotas y cancelación anticipada.

Registrar fecha, importe, forma de pago, referencia y usuario. Conservar historial íntegro. Los pagos confirmados solo se reversan mediante proceso autorizado y auditado.

**Regla de imputación (a confirmar en Fase 1 si el usuario no la define):** aplicar primero a intereses devengados y luego a capital; los adelantos se imputan a las cuotas más próximas. Documentar la decisión final en `PROJECT_PLAN.md`.

Alertas de cuotas próximas a vencer y vencidas.

---

## 15. Empleados

CRUD completo: código, CI, nombres, apellidos, fecha de nacimiento, dirección, teléfono, correo, fotografía, fecha de contratación, área, puesto, observaciones y activo/inactivo.

Consulta de la información individual.

---

## 16. Áreas

CRUD: nombre, descripción y activo/inactivo.

Ejemplos: Administración, Gerencia, Ventas, Almacén, Contabilidad, Taller, Recursos Humanos.

---

## 17. Puestos

CRUD: nombre, descripción, área asociada y activo/inactivo.

Ejemplos: Gerente, Administrador, Vendedor, Cajero, Encargado de almacén, Técnico automotriz, Contador.

---

## 18. Usuarios y autenticación

Cada usuario se asocia a un empleado.

Formulario: nombre de usuario, correo, contraseña, confirmación, empleado asociado, rol y activo/inactivo.

- Buscador de empleados existentes.
- Si el empleado no existe, crear uno sin salir del formulario y seleccionarlo automáticamente.
- Evitar que un empleado tenga múltiples usuarios, salvo configuración explícita.

Roles iniciales: Superadministrador, Administrador, Vendedor, Cajero, Almacenero, Técnico.

Permisos por módulo y acción: ver, crear, editar, eliminar, autorizar, anular y exportar.

Autorización aplicada en frontend y backend; el servidor siempre valida.

---

## 19. Perfil del usuario

Mostrar fotografía, nombre, correo, nombre de usuario, empleado, área, puesto y rol.

Permitir actualizar datos personales autorizados y cambiar contraseña.

---

## 20. Modo claro y oscuro

- Claro, oscuro y automático según el sistema operativo.
- Predeterminado: modo del sistema.
- Selector en el encabezado.
- Preferencia persistida por usuario.
- Consistencia visual total.

La implementación debe seguir las guías de `modern-web-guidance` indicadas en `AGENTS.md`.

---

## 21. Configuración general

Nombre de empresa, logotipo, NIT, dirección, teléfono, correo, moneda, formato de fechas, datos de contacto, misión, visión, tasa de interés predeterminada, métodos de pago, datos QR, parámetros de comprobantes y stock mínimo predeterminado.

Moneda inicial: `Bs`. Zona horaria: `America/La_Paz`.

---

## 22. Auditoría y seguridad

Registrar usuario, acción, módulo, registro afectado, valores anteriores y nuevos, fecha/hora e IP disponible.

Operaciones críticas: confirmación y anulación de ventas, ajustes de inventario, registro y anulación de pagos, cambios en créditos y modificación de permisos.

Aplicar CSRF, validación, protección contra SQL Injection y XSS, policies, validación de archivos, hash de contraseñas y transacciones. Ver `AGENTS.md` para las reglas técnicas.

---

## 23. Estados de los registros

Catálogos con campo booleano `activo`: categorías, subcategorías, productos, combos, servicios, clientes, proveedores, empleados, áreas, puestos, usuarios, almacenes, configuraciones y demás catálogos.

Operaciones comerciales (ventas, compras, créditos, pagos) con estados de negocio y `soft deletes`; nunca borrado físico.

Los registros inactivos no pueden usarse en nuevas operaciones.

---

## 24. Diseño visual y UX

Interfaz limpia, jerarquía visual clara, sidebar elegante, encabezado moderno, tarjetas, tablas profesionales, formularios organizados, modales, animaciones suaves, skeletons, toasts, confirmaciones críticas y diseño responsive.

Paleta: azul oscuro/grafito para estructura, azul como primario, gris neutro en fondos, blanco en superficies, verde para éxito, amarillo/naranja para advertencias.

Evitar interfaces recargadas y animaciones que perjudiquen el rendimiento.

Toda decisión de UI/CSS/JS debe pasar por `modern-web-guidance` según `AGENTS.md`.

---

## 25. Modelo de datos

Estructura relacional normalizada con migraciones, modelos Eloquent, relaciones, índices y restricciones.

Tablas principales:

```text
users, roles, permissions, employees, areas, positions
customers, suppliers
categories, subcategories, brands, products, product_images, product_vehicle_types
combos, combo_items, services
warehouses, inventory, inventory_movements
purchases, purchase_details
sales, sale_details, payments
credits, credit_installments, credit_payments
company_settings, audit_logs
```

Notas:

- `inventory` puede ser una caché derivada de movimientos, con reconciliación documentada.
- Claves foráneas e índices en búsquedas frecuentes: SKU, código de barras, CI/NIT, fechas y estados.
- Restricciones únicas donde aplique: SKU, código de empleado, NIT de proveedor, número de compra/venta/crédito.
- Montos e intereses en `DECIMAL(12,2)`.
- `timestamps` con zona horaria `America/La_Paz`.
- No almacenar lo que pueda calcularse fácilmente, salvo snapshot histórico.
- En ventas y créditos conservar precios, tasas y condiciones vigentes al momento de la operación.

---

## 26. Reportes

Con filtros por fecha:

- Ventas diarias y mensuales.
- Ventas por vendedor, por producto y productos más vendidos.
- Inventario actual, kardex y stock bajo.
- Compras por proveedor.
- Ingresos y egresos.
- Cuentas por cobrar, créditos vigentes, cuotas vencidas y pagos recibidos.
- Rentabilidad estimada por producto.

Exportación a PDF y Excel cuando corresponda.

---

## 27. Reglas de negocio

1. Ninguna venta confirmada descuenta más stock del disponible.
2. Las ventas de combos descuentan sus componentes.
3. Las ventas confirmadas no se editan directamente.
4. Las anulaciones generan movimientos inversos.
5. Los pagos mantienen historial íntegro.
6. Los pagos parciales actualizan saldos correctamente.
7. Las operaciones financieras usan transacciones.
8. Precios y tasas se conservan históricamente.
9. Registros inactivos no se usan en operaciones nuevas.
10. Permisos se validan siempre en backend.
11. No se permiten pagos superiores al saldo, salvo mecanismo explícito de saldo a favor.
12. Toda operación identifica al usuario responsable.
13. No se permiten inconsistencias entre ventas, pagos e inventario.
14. Mostrar un QR no equivale a pago confirmado.
15. Los pagos confirmados solo se reversan con autorización y auditoría.

---

## 28. Estrategia de desarrollo

No desarrollar todo en un solo bloque. Trabajar incrementalmente.

### Fase 1 — Análisis (con corte obligatorio)

Antes de modificar archivos:

- Inspeccionar estructura, dependencias, versiones y configuración real.
- Verificar conexión a MySQL.
- Detectar funcionalidades reutilizables.
- Resolver la ambigüedad del workspace descrita en `AGENTS.md`.
- Generar `PROJECT_PLAN.md` con arquitectura, carpetas, módulos, ERD, relaciones, reglas, seguridad, fases y dependencias.

**Detenerse y esperar aprobación. No implementar todavía.**

### Fase 2 — Infraestructura y seguridad

Autenticación, usuarios, empleados, áreas, puestos, roles, permisos, perfil, layout, sidebar y tema claro/oscuro.

### Fase 3 — Catálogos

Categorías, subcategorías, marcas, tipos de vehículo, productos, imágenes, combos y servicios.

### Fase 4 — Clientes, proveedores e inventarios

Clientes, proveedores, almacenes, compras, inventario, movimientos y kardex.

### Fase 5 — Ventas y pagos

POS, búsqueda rápida, detalle, servicios, efectivo, QR, pagos mixtos y comprobantes.

### Fase 6 — Créditos

Financiamiento, cálculo de cuotas, cronogramas, pagos, parciales, saldos, vencimientos y reportes.

### Fase 7 — Dashboard y reportes

Indicadores, gráficos, filtros y exportaciones.

### Fase 8 — Pruebas y auditoría

Pruebas funcionales y de seguridad, con énfasis en cálculos, inventario, concurrencia, anulaciones, pagos parciales, permisos y validaciones.

---

## 29. Criterios de aceptación transversales

- Sin código duplicado.
- Sin botones sin funcionalidad.
- Sin datos ficticios en módulos que consultan la base de datos real; los seeders son demostrativos y nunca se ejecutan en producción.
- Ningún módulo se marca terminado si sus operaciones principales no funcionan.
- Cada fase termina con resumen de archivos, migraciones, pruebas, instrucciones de prueba y pendientes.
- Las decisiones de arquitectura se documentan en `PROJECT_PLAN.md`.
- Toda UI respeta `AGENTS.md` y `modern-web-guidance`.
