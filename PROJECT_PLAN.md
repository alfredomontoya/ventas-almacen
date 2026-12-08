# PROJECT_PLAN.md

Plan técnico del **Sistema Integral de Ventas y Almacén de Llantas**.

Generado en la **Fase 1**. Especificación funcional: `PROJECT_SPEC.md`. Reglas operativas: `AGENTS.md`.

**Estado: Fase 1 completada. Se requiere aprobación antes de iniciar la Fase 2.**

---

## 1. Estado del workspace y decisiones base

### 1.1 Verificación realizada

| Elemento | Resultado |
|---|---|
| Ruta | `D:\progra\ventas-almacen` |
| `composer.json` / `artisan` / `package.json` | No existen |
| PHP | 8.3.28 |
| Composer | 2.10.2 |
| Node | v24.19.0 |
| npm | 11.17.0 |
| MySQL | 8.4.7 (`C:\wamp64\bin\mysql\mysql8.4.7\bin\mysql.exe`) |
| `mysql` en PATH | No; usar la ruta absoluta |
| Proyecto Laravel | **Se crea desde cero** (decisión del usuario) |

### 1.2 Decisiones cerradas

| Tema | Decisión |
|---|---|
| Backend | Laravel 13 si está disponible; si no, la versión compatible con PHP 8.3.28. |
| Organización backend | Por dominio: `app/Modules/<Modulo>/...`. |
| Frontend | React + TypeScript strict, Inertia.js. |
| Navegación | Inertia `<Link>` / `router`. Sin React Router. |
| Rutas TS | Wayfinder (`laravel/wayfinder`). Prohibido URLs manuales. |
| SSR de Inertia | Diferido a Fase 7; activar solo con justificación CWV. |
| Estilos | Tailwind CSS v4 + shadcn/ui + Lucide React. |
| Formularios | `useForm` para CRUD simple; RHF + Zod para POS/créditos/pagos. |
| Validación backend | Form Requests + Policies + Actions/Services. |
| Base de datos | MySQL; montos `DECIMAL(12,2)`; zona horaria `America/La_Paz`. |
| Moneda / locale | `Bs`, `es-BO`, fecha `dd/mm/yyyy`. |
| Roles y permisos | `spatie/laravel-permission`. |
| Autenticación | Laravel Fortify; registro público deshabilitado; 2FA diferido. |
| Auditoría | Implementación propia en `audit_logs`, sin guardar datos sensibles. |
| Multi-almacén | Un almacén por defecto; modelo preparado para múltiples. |
| Calidad | Pint, PHPStan/Larastan, ESLint, Prettier, Pest, Vitest, Playwright. |
| Estándar de tamaño | Funciones ≤30 líneas (máx 50), archivos ≤200 líneas, anidamiento ≤3. |
| UI/CSS/JS | Uso obligatorio de `modern-web-guidance` antes de implementar. |

---

## 2. Arquitectura general

```text
Navegador
  └─ React/TSX (Inertia Pages, Components ui, Hooks, Schemas Zod)
       └─ Inertia.js + Wayfinder
            └─ Laravel Routes
                 └─ Middleware (auth, HandleInertiaRequests)
                      └─ Controller delgado
                           └─ Form Request + Policy
                                └─ Action / Service (transacción + lockForUpdate)
                                     ├─ Eloquent Models (dominio)
                                     ├─ InventoryMovement (stock derivado)
                                     ├─ AuditLog
                                     └─ MySQL
```

Principios:

- El controlador nunca contiene lógica de negocio.
- El frontend nunca decide permisos definitivos; solo oculta opciones.
- Todo cambio de stock pasa por `inventory_movements`.
- Toda operación financiera es transaccional y auditable.
- Los montos nunca se manejan con coma flotante.

---

## 3. Estructura de carpetas

### 3.1 Backend

```text
app/
  Modules/
    Auth/
    Employees/
    Organization/       # areas, positions
    Customers/
    Suppliers/
    Catalog/            # categories, subcategories, brands, products, images, vehicle types
    Combos/
    Services/
    Warehouses/
    Inventory/
    Purchases/
    Sales/
    Credits/
    Settings/
    Audit/
    Reports/
    Dashboard/
  Http/
    Middleware/
  Providers/
  Models/               # solo modelos transversales si aplica
database/
  migrations/
  seeders/
  factories/
routes/
  web.php
tests/
  Feature/Modules/<Modulo>/
  Unit/Actions/
```

Cada módulo:

```text
app/Modules/<Modulo>/
  Actions/
  Services/
  Data/
  Models/
  Policies/
  Repositories/
  Http/Requests/
  Http/Controllers/
```

### 3.2 Frontend

```text
resources/js/
  Pages/
    Auth/
    Dashboard/
    Employees/
    Organization/
    Customers/
    Suppliers/
    Catalog/
    Combos/
    Services/
    Warehouses/
    Inventory/
    Purchases/
    Sales/
    Credits/
    Settings/
    Reports/
    Profile/
  Components/
    ui/                 # shadcn/ui
    Layouts/
    Common/
    <Modulo>/
  Hooks/<Modulo>/
  Schemas/<Modulo>/
  Types/<Modulo>/
  Lib/
resources/css/
  app.css
```

---

## 4. Módulos

| Módulo | Dominio | Responsabilidad principal |
|---|---|---|
| Auth / Usuarios | `Auth` | Fortify, usuarios, rol por usuario, perfil. |
| Empleados | `Employees` | CRUD de empleados y alta embebida desde usuarios. |
| Áreas y puestos | `Organization` | Estructura organizacional. |
| Clientes | `Customers` | CRUD, búsqueda, historial. |
| Proveedores | `Suppliers` | CRUD, historial de compras. |
| Categorías, marcas, productos | `Catalog` | Catálogo, atributos de llantas e imágenes. |
| Combos | `Combos` | Paquetes y descuento de componentes. |
| Servicios | `Services` | Servicios automotrices vinculables a ventas. |
| Almacenes e inventario | `Warehouses`, `Inventory` | Movimientos, kardex, alertas, concurrencia. |
| Compras | `Purchases` | Entradas desde proveedor. |
| Ventas | `Sales` | POS, pagos efectivo/QR/mixto, comprobante. |
| Créditos | `Credits` | Amortización, cronograma, pagos y saldos. |
| Configuración | `Settings` | Empresa, tasas, QR, comprobantes. |
| Auditoría | `Audit` | Registro de operaciones críticas. |
| Dashboard y reportes | `Dashboard`, `Reports` | Indicadores y exportaciones. |

---

## 5. Modelo entidad-relación

### 5.1 Tablas principales

```text
users
roles
permissions
model_has_roles
model_has_permissions
role_has_permissions
employees
areas
positions
customers
suppliers
categories
subcategories
brands
products
product_images
product_vehicle_types
combos
combo_items
services
warehouses
inventory
inventory_movements
purchases
purchase_details
sales
sale_details
payments
credits
credit_installments
credit_payments
company_settings
audit_logs
```

### 5.2 Relaciones clave

| Relación | Cardinalidad | Notas |
|---|---|---|
| `employee` → `user` | 1:1 | Un empleado como máximo un usuario salvo configuración explícita. |
| `area` → `positions` | 1:N | Puesto pertenece a área. |
| `area` → `employees` | 1:N | Empleado pertenece a área. |
| `position` → `employees` | 1:N | Empleado pertenece a puesto. |
| `user` ↔ `roles/permissions` | N:M | Spatie Permission. |
| `customer` → `sales` | 1:N | Consumidor final como cliente configurable. |
| `customer` → `credits` | 1:N | Historial crediticio. |
| `supplier` → `purchases` | 1:N | Historial de compras. |
| `category` → `subcategories` | 1:N | Autorreferencia para multinivel. |
| `category` → `products` | 1:N | Producto principales por categoría. |
| `product` → `product_images` | 1:N | Imagen principal y orden. |
| `product` ↔ `vehicle_types` | N:M | Aplicación del producto. |
| `combo` → `combo_items` | 1:N | Cada ítem referencia un producto y cantidad. |
| `product` → `inventory` | 1:N por almacén | Único por `(product_id, warehouse_id)`. |
| `product` → `inventory_movements` | 1:N | Kardex; stock derivado. |
| `warehouse` → `inventory` | 1:N | Un almacén por defecto. |
| `purchase` → `purchase_details` | 1:N | Snapshot de precio de compra. |
| `sale` → `sale_details` | 1:N | Productos o servicios con snapshot de precio. |
| `sale` → `payments` | 1:N | Efectivo, QR, mixto. |
| `sale` → `credit` | 1:1 opcional | Solo si la venta es a crédito. |
| `credit` → `credit_installments` | 1:N | Cronograma. |
| `credit_installment` → `credit_payments` | 1:N | Pagos parciales permitidos. |
| `audit_logs` → `user` | N:1 | `subject` polimórfico. |

### 5.3 Restricciones e índices

- `DECIMAL(12,2)` para todos los montos, tasas e intereses.
- Índices únicos: `products.sku`, `employees.code`, `suppliers.nit`, números de compra/venta/crédito, `(product_id, warehouse_id)` en `inventory`.
- Índices en `created_at`, `due_date`, `status`, `customer_id`, `product_id`.
- Foreign keys con `restrict` en operacioneshistóricas; `cascade` solo en detalles dependientes.
- `soft_deletes` en ventas, compras, créditos y pagos.
- `company_settings` como fila singleton con auditoría.

---

## 6. Reglas de negocio

Ver `PROJECT_SPEC.md`, sección 27. Reglas operativas adicionales:

1. Confirmar venta = transacción única con cabecera, detalles, pagos, movimientos de salida y comprobante.
2. Confirmar compra = transacción única con cabecera, detalles y movimientos de entrada.
3. Stock se verifica **dentro** de la transacción con `lockForUpdate()`.
4. Ventas confirmadas no se editan; se anulan con movimientos inversos.
5. Pagos confirmados no se editan ni eliminan; se reversan con autorización y auditoría.
6. Imputación propuesta de pagos de crédito: primero intereses devengados, luego capital; adelantos a cuotas más próximas. **Pendiente de confirmación del usuario.**
7. Combo descuenta componentes; no genera stock propio.
8. Registros inactivos no se usan en nuevas operaciones.
9. QR requiere confirmación de usuario autorizado; visualizarlo no acredita el pago.
10. No se permiten pagos mayores al saldo salvo saldo a favor explícito.

---

## 7. Estrategia de seguridad

- Autenticación Fortify con throttling de login y restablecimiento de contraseña.
- Roles y permisos por módulo/acción con Spatie; validación definitiva en Policies.
- Form Requests para toda entrada HTTP; Zod en frontend.
- CSRF activo; Eloquent/Query Builder para evitar SQL Injection.
- Escapado por React y saneamiento explícito de HTML si se llega a renderizar contenido enriquecido.
- Validación de imagen: MIME real, tamaño máximo, extensión permitida y almacenamiento fuera de `public`.
- Contraseñas con hash; secretos en `.env`; `.env.example` sin valores reales.
- Auditoría de: confirmar/anular venta, ajustes de inventario, pagos, reversiones, créditos y permisos.
- Logs sin contraseñas, tokens ni datos sensibles.
- Transacciones + bloqueos en inventario, ventas, compras y pagos.

---

## 8. Estrategia Inertia

- `HandleInertiaRequests` comparte: `auth.user` (con roles/permisos), `settings`, `flash`, `errors` y helpers de Wayfinder.
- Controladores devuelven `Inertia::render('<Modulo>/<Pagina>', props)`.
- Rutas web generadas con Wayfinder; el frontend importa helpers tipados.
- `useForm` para CRUD simple; RHF + Zod para POS, créditos y pagos mixtos.
- Errores del servidor mapeados a Zod/RHF y anunciados con `aria-live`.
- Partial reloads para búsqueda POS y filtros de tablas.
- Deferred props para gráficos del dashboard.
- `FormData` para carga de imágenes y comprobantes, con progreso.
- SSR diferido a Fase 7.

---

## 9. Estándares de código

| Ámbito | Regla |
|---|---|
| PHP | PSR-12, Pint, PHPStan/Larastan nivel alto. |
| TypeScript | Strict, sin `any`, ESLint + Prettier, 2 espacios. |
| Backend | Por dominio; Action por operación; controlador delgado. |
| Frontend | Un componente por archivo; lógica en hooks/actions. |
| Funciones | ≤30 líneas ideal, ≤50 máximo, ≤3 niveles de anidamiento. |
| Archivos | ≤200 líneas ideal; dividir si crece. |
| Nomenclatura | PascalCase para componentes/modelos; camelCase para funciones; snake_case en BD. |
| Pruebas | Espejo de la estructura de módulos. |
| UI | `modern-web-guidance` obligatorio antes de escribir interfaz. |

---

## 10. Dependencias previstas

### 10.1 Composer (producción)

- `laravel/framework`
- `inertiajs/inertia-laravel`
- `laravel/wayfinder`
- `laravel/fortify`
- `spatie/laravel-permission`
- `barryvdh/laravel-dompdf` (PDF)
- `maatwebsite/excel` (Excel)

QR: generación local en SVG; evaluar `bacon/bacon-qr-code` solo si se necesita decodificación.

### 10.2 Composer (desarrollo / calidad)

- `pestphp/pest`, `pestphp/pest-plugin-laravel`
- `larastan/larastan`
- `laravel/pint`

### 10.3 npm

- `react`, `react-dom`, `@inertiajs/react`
- `typescript`, `vite`, `@vitejs/plugin-react`
- `tailwindcss@4`, `@tailwindcss/vite`
- `lucide-react`
- `react-hook-form`, `zod`, `@hookform/resolvers`
- `recharts`
- Radix UI primitives requeridos por shadcn/ui, `clsx`, `tailwind-merge`, `class-variance-authority`
- `vitest`, `@testing-library/react`, `@playwright/test`
- `eslint`, `prettier`

Toda dependencia nueva se justifica y registra aquí antes de instalarse.

---

## 11. Fases de implementación

| Fase | Alcance | Criterio de salida |
|---|---|---|
| 1 | Verificación y este plan | Aprobación del usuario. **Corte obligatorio.** |
| 2 | Bootstrap Laravel/Inertia, Fortify, usuarios, empleados, áreas, puestos, roles, permisos, perfil, layout, sidebar, tema | Auth funcional; permisos en backend; tests de infraestructura pasan; Pint/PHPStan/ESLint/Prettier limpios. |
| 3 | Categorías, subcategorías, marcas, tipos de vehículo, productos, imágenes, combos, servicios | CRUD completo; imágenes; combos descuentan componentes; tests pasan. |
| 4 | Clientes, proveedores, almacenes, compras, inventario, movimientos, kardex | Stock solo por movimientos; compras incrementan inventario; kardex consistente. |
| 5 | POS, búsqueda rápida, detalle, servicios, efectivo, QR, mixto, comprobante | Venta transaccional; QR requiere confirmación; PDF generado; tests de concurrencia. |
| 6 | Créditos, amortización, cronograma, pagos parciales, saldos, vencimientos | Cálculo correcto; última cuota ajustada; reversiones auditadas. |
| 7 | Dashboard, reportes, exportaciones, optimización y decisión de SSR | Indicadores reales; CWV medidos; exportaciones PDF/Excel; SSR decidido. |
| 8 | Pruebas finales y auditoría | Flujos críticos cubiertos; seguridad verificada; documentación final. |

---

## 12. Pruebas

### 12.1 Backend

- Pest para Feature y Unit.
- Casos obligatorios: cálculo de cuotas, tasa 0, redondeo de última cuota, pagos parciales, adelantos, stock insuficiente, ventas simultáneas, anulación con movimientos inversos, permisos por rol, validación de archivos.

### 12.2 Frontend

- Vitest para componentes y schemas Zod.
- Playwright para: login, alta de usuario con empleado embebido, CRUD de catálogo, venta POS, pago mixto, pago de cuota.
- Accesibilidad: foco visible, teclado en POS, `aria-live` en errores.

### 12.3 Comandos

```sh
./vendor/bin/pint --test
./vendor/bin/phpstan analyse
npx eslint .
npx prettier --check .
php artisan test
npm run test
npm run build
```

---

## 13. Riesgos y decisiones pendientes

| Tema | estado | Acción |
|---|---|---|
| Imputación de pagos de crédito | Propuesta: intereses → capital | Confirmar con el usuario antes de Fase 6. |
| PDF / Excel | Propuestas: DomPDF / Maatwebsite | Confirmar al instalar en Fase 2 o 7. |
| QR local SVG | Propuesto sin dependencia de pago | Confirmar si se requiere API bancaria real. |
| Registro público | Propuesto deshabilitado | Confirmar en Fase 2. |
| 2FA | Diferido | Confirmar si se requiere en Fase 2. |
| Auditoría propia vs Spatie | Propuesta propia | Confirmar en Fase 2. |
| Multi-almacén real | Propuesto un almacén por defecto | Confirmar si se requieren varios desde Fase 4. |
| SSR | Diferido a Fase 7 | Medir CWV antes de activar. |

---

## 14. Checkpoint actual

Este documento cierra la **Fase 1**.

**No se ha escrito código de aplicación todavía.** No iniciar la Fase 2 hasta recibir aprobación explícita.
