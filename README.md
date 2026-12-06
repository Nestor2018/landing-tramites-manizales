# Landing Page — Trámites de Tránsito Manizales

Landing page estática, mobile-first y optimizada para campañas de Google Ads (Red de Búsqueda), diseñada para convertir visitas en clics hacia WhatsApp con mensajes prellenados por servicio.

## Datos de la página

- Marca: Trámites de Tránsito Manizales · Atención directa: Juan Antonio Gómez
- WhatsApp: `+57 310 391 3345` (`573103913345` en `src/config/business.ts`)
- Horarios: Lunes a Viernes 8:00 AM - 6:00 PM | Sábados 8:00 AM - 1:00 PM

Pendiente:

- Google Ads / GTM: sin ID de campaña por ahora. Cuando lo tengas, agregá el snippet de GTM o gtag.js en `index.html` (hay un comentario guía en el `<head>`).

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
