# Landing Page — Trámites de Tránsito Manizales

Landing page estática, mobile-first y optimizada para campañas de Google Ads (Red de Búsqueda), diseñada para convertir visitas en clics hacia WhatsApp con mensajes prellenados por servicio.

## Datos de la página

- Marca: Trámites de Tránsito Manizales · Atención directa: Juan Antonio Gómez
- WhatsApp: `+57 310 391 3345` (`573103913345` en `src/config/business.ts`)
- Horarios: Lunes a Viernes 8:00 AM - 6:00 PM | Sábados 8:00 AM - 1:00 PM

## Analítica y seguimiento

- **Google Analytics 4 (activo):** Propiedad `Trámites de Tránsito (traspasosymatriculas.com)` (ID de medición `G-M4N2QV8882` configurado en `index.html`). Registra tiempo real, vistas por sección (`section_view`), profundidad de scroll (`scroll_depth`), apertura de preguntas frecuentes (`faq_open`), clics de navegación (`nav_click`), tiempo activo (`engaged_time`) y conversiones a WhatsApp (`whatsapp_click`, evento clave).
- **Google Ads (activo):** Cuenta `Trámites de Tránsito` (`308-428-3397`) vinculada a GA4 (`G-M4N2QV8882`) con etiquetado automático e importación directa del evento clave `whatsapp_click` como acción de conversión principal (`Contacto`).

## Comandos

```bash
# Instalar dependencias
bun install

# Servidor local de desarrollo
bun run dev

# Verificar tipos (TypeScript estricto)
bun run typecheck

# Linter y formato (Biome)
bun run lint
bun run format

# Compilar versión de producción (carpeta dist/)
bun run build
```

## Despliegue

- **Cloudflare Workers (activo)**: Workers Builds compila cada push a `main` (`bun run build` + `npx wrangler deploy`, configuración en `wrangler.jsonc`)
- **Dominio:** https://traspasosymatriculas.com (registrado en Namecheap, DNS en Cloudflare; `www` redirige al dominio raíz con 301 y todo el tráfico usa HTTPS)
- Fallback: https://landing-tramites-manizales.neybluenefa.workers.dev
