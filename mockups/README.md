# Tono 05 — Entrega de diseño UX/UI

Prototipo navegable de alta fidelidad en HTML/CSS. Abrir `presentacion.html` para la
presentación al cliente, o `index.html` para recorrer el sitio como una clienta.

## Cómo verlo
Abrir cualquier `.html` en el navegador (doble clic funciona). Recomendado empezar por:

1. **`presentacion.html`** — 20 láminas tipo case study (portada, problema, objetivos,
   concepto, moodboard, paleta/tipografía, sitemap, user flows, pantallas embebidas
   en mockups de navegador y teléfono, design system, responsive, beneficios).
2. **`index.html`** — homepage completa; desde ahí todo está conectado.
3. **`design-system.html`** — fundamentos y componentes con variantes y estados.

## Sitemap / archivos

### Sitio público
| Archivo | Pantalla |
|---|---|
| `index.html` | Inicio (14 secciones) |
| `servicios.html` | Catálogo con filtros, orden, estado vacío, modal de filtros |
| `servicio.html` | Detalle de servicio (galería, políticas, reseñas, CTA sticky) |
| `galeria.html` | Nail art masonry + lightbox + favoritos |
| `equipo.html` | Página del equipo |
| `manicurista.html` | Perfil de manicurista |
| `reservar.html` | **Flujo de reserva completo en 6 pasos** (prototipo funcional) |
| `login.html` | Login, registro, recuperación, verificación de correo |
| `cuenta.html` | Portal de clienta (7 vistas + estado vacío) |
| `nosotros.html` / `faq.html` / `contacto.html` / `politicas.html` | Informativas |
| `404.html` / `mantenimiento.html` | Páginas de error |

### Panel interno
| Archivo | Pantalla |
|---|---|
| `admin/index.html` | Dashboard + 6 modales operativos + drawer de cita |
| `admin/calendario.html` | Calendario por manicurista (bloques, estados, bloqueos) |
| `admin/citas.html` | Gestión de citas (tabla/tarjetas, bulk, menú contextual) |
| `admin/servicios.html` | Gestión de servicios + modal crear/editar |
| `admin/manicuristas.html` | Perfiles, horarios, ausencias, comisiones, métricas |
| `admin/clientas.html` | Buscador + ficha 360 de clienta |
| `admin/pagos.html` | Movimientos y comisiones |
| `admin/reportes.html` | Reportes con gráficas y exportación |
| `staff.html` | Portal de manicurista (solo su información) |

## Flujos conectados del prototipo
- **Reserva:** Inicio → Servicios → Detalle → `reservar.html` (Servicio → Manicurista →
  Fecha/hora → Datos → Anticipo con estados de pago → Confirmación) → Portal de clienta.
  El primer intento de pago se rechaza a propósito para demostrar el estado de error.
- **Operación:** `login.html` (acceso administración) → Dashboard → Calendario →
  Drawer de cita → Cambiar estado → Registrar pago.
- Código promocional funcional en el paso 5: `VERANO15`.

## Sistema
- Tokens y componentes en `assets/tono05.css`; comportamiento compartido en `assets/tono05.js`.
- Paleta: marfil #F7F3ED · blanco #FFFCF8 · carbón #24211F · vino #6C304A (acento) ·
  arcilla #C98F96 · arena #D9CABC · salvia #728779 (éxito) · rojo apagado #A45555 (error).
- Tipografía: Fraunces (títulos) + Inter (interfaz), vía Google Fonts.
- Grid 12/8/4 columnas · espaciado múltiplos de 8 · radios 8–14px · WCAG AA ·
  táctil ≥44px · breakpoints 1440 / 900–768 / 600–390.
- Fotos: se usan las imágenes reales del proyecto (`hero.jpg`, `editorial.jpg`,
  `servicio1.jpg`) con variantes de duotono CSS; los retratos del equipo llevan
  placeholder con nota de dirección de arte, pendientes de sesión fotográfica.
