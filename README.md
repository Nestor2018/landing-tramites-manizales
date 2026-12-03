# Landing Page — Trámites de Tránsito Manizales

Landing page estática, mobile-first y optimizada para campañas de Google Ads (Red de Búsqueda), diseñada para convertir visitas en clics hacia WhatsApp con mensajes prellenados por servicio.

## Antes de publicar (Reemplazar datos)

1. Abre `src/config/business.ts` y actualiza:
   - `businessName`: nombre comercial o nombre del tramitador.
   - `whatsappPhone`: número de WhatsApp de Colombia con prefijo `57` (ej. `573101234567`).
   - `displayPhone`: formato legible para el pie de página (ej. `+57 310 123 4567`).
   - `businessHours`: horario real de atención.
   - `gtmId`: ID de Google Tag Manager o Google Ads.
2. Abre `index.html` y reemplaza el nombre en `<title>` / JSON-LD `LocalBusiness` y agrega tu etiqueta real de Google Tag Manager o Google Ads (`AW-XXXXXXXXXX`).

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

## Despliegue recomendado

- **Cloudflare Pages** o **Vercel**
- Comando de build: `bun run build`
- Directorio de salida: `dist`
