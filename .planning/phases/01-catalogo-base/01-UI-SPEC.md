---
phase: 01
slug: catalogo-base
status: approved
shadcn_initialized: true
preset: slate
created: 2026-05-19
---

# Phase 01 — UI Design Contract

> Visual and interaction contract for frontend phases. Generated for Phase 1 and aligned to the locked decisions in `01-CONTEXT.md`.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | shadcn |
| Preset | slate |
| Component library | radix |
| Icon library | lucide-react |
| Font | Space Grotesk for headings + Source Sans 3 for body |

---

## Spacing Scale

Declared values (must be multiples of 4):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon gaps, badge padding |
| sm | 8px | Cell spacing, compact controls |
| md | 16px | Default element spacing |
| lg | 24px | Card and panel padding |
| xl | 32px | Main layout gaps |
| 2xl | 48px | Section separation |
| 3xl | 64px | Page shell spacing |

Exceptions: none

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 16px | 400 | 1.5 |
| Label | 14px | 600 | 1.4 |
| Heading | 24px | 700 | 1.2 |
| Display | 32px | 700 | 1.1 |

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | `#F4F1EA` | Page background, large surfaces |
| Secondary (30%) | `#D9E2EC` | Sidebar, cards, detail panel, table chrome |
| Accent (10%) | `#C26D3A` | Primary CTA, active nav state, selected row highlight |
| Destructive | `#B9382F` | Inactivate action, destructive confirmations only |

Accent reserved for: primary buttons, active sidebar item, selected table row, focused filter state

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA | Guardar producto |
| Empty state heading | Aun no hay productos registrados |
| Empty state body | Crea tu primer producto desde la seccion Nuevo producto para empezar a construir el catalogo. |
| Error state | No se pudo cargar el catalogo. Intenta nuevamente o verifica que el backend este activo. |
| Destructive confirmation | Inactivar producto: Este producto dejara de aparecer como activo, pero podras reactivarlo despues. |

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| shadcn official | button, card, input, textarea, table, badge, dialog, select, separator, sheet | not required |

---

## Layout Contract

- La app usa una shell administrativa con `sidebar` fijo a la izquierda y panel principal a la derecha.
- El sidebar solo muestra dos entradas en esta fase: `Productos` y `Nuevo producto`.
- La vista `Productos` usa composicion en dos columnas:
  - tabla principal de productos
  - panel lateral de detalle del producto seleccionado
- La vista `Nuevo producto` usa un formulario principal centrado dentro del panel, no modal.
- No se usaran tabs adicionales, dashboards metricos ni resumenes avanzados en esta fase.

## View Contracts

### Productos

- El listado principal sera una tabla.
- Columnas minimas visibles:
  - nombre
  - categoria
  - precio
  - stock inicial
  - stock minimo
  - estado
- Cada fila debe ser clickeable.
- La fila seleccionada abre el detalle al lado y debe quedar visualmente resaltada con el color de acento en version suave.
- Acciones visibles en esta vista:
  - editar
  - inactivar o reactivar
  - filtro por activos, inactivos o todos

### Nuevo producto

- El formulario debe mostrar los campos:
  - nombre
  - descripcion
  - categoria
  - precio
  - stock inicial
  - stock minimo
- Los campos numericos deben mostrar validacion cercana al input, no en alert global.
- El boton principal siempre usa el copy `Guardar producto`.

### Detalle lateral

- Debe mostrar los datos completos del producto seleccionado.
- Si el producto esta inactivo, el panel debe indicarlo con badge de estado visible.
- Los productos inactivos pueden reactivarse desde la vista de productos.
- Los productos inactivos no deben exponer accion de edicion.

## Interaction Contract

- La lista de productos se carga desde el backend al entrar a la vista `Productos`.
- Despues de crear, editar, inactivar o reactivar un producto, la tabla se recarga desde el backend.
- La inactivacion usa confirmacion previa.
- El filtro de estado debe ser visible en la parte superior de la tabla, no escondido dentro del detalle.
- La vista vacia no debe sentirse rota: debe mostrar CTA clara para ir a `Nuevo producto`.

## Visual Direction

- El look debe sentirse como sistema administrativo sobrio, no como landing page.
- Evitar fondos planos blanco puro con acentos genericos; usar base calida clara con paneles azul grisaceo suave.
- Bordes redondeados moderados: 10px a 14px.
- Sombras suaves y funcionales; no glassmorphism ni efectos de moda.
- Iconografia minima y utilitaria.

## Accessibility Contract

- Contraste suficiente entre texto y superficies.
- Toda accion primaria o destructiva debe tener texto, no solo icono.
- Estados activo/inactivo no dependen solo del color; deben incluir badge o label textual.
- La tabla debe conservar legibilidad en laptop comun; si no cabe, priorizar scroll horizontal antes que truncar semantica critica.

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS

**Approval:** approved 2026-05-19
