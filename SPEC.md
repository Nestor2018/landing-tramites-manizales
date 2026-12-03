# Project Spec: Transit Paperwork Landing Page

## Business Context
Landing page designed specifically to receive paid traffic from Google Ads
(Search Network) for a private vehicle transit broker based in Manizales,
Caldas, Colombia.

- **Core Value Proposition:** Fast, safe vehicle paperwork in Manizales and
  nationwide (Bogotá, Medellín, Cali, Pereira, Armenia, etc.) via trusted
  local contacts—no need for the client to travel.
- **Primary Conversion Goal:** Direct clicks to WhatsApp with contextual
  pre-filled messages per service.
- **Compliance Constraint:** Must include a clear disclaimer in the footer
  stating this is a private brokerage service, NOT the Secretaría de Movilidad
  (prevents Google Ads policy rejections).

## Brand Data
- Business Name: `Trámites de Tránsito Manizales` (broker: Juan Antonio Gómez)
- WhatsApp Phone: `573103913345` (+57 310 391 3345)
- City / Base: `Manizales, Caldas, Colombia`
- Business Hours: `Lunes a Viernes 8:00 AM - 6:00 PM | Sábados 8:00 AM - 1:00 PM`
- Google Ads / GTM ID: pending (campaign not configured yet)

## Tech Stack & Standards
- **Package Manager / Runtime:** Bun
- **Framework / Bundler:** Rsbuild + React + TypeScript
- **Type Safety:** Strict TypeScript (`no any`, `no unknown`)
- **Styling:** SCSS Modules (mobile-first, CSS custom properties for tokens)
- **Linting / Formatting:** Biome
- **Language Rules:** Code, identifiers, and comments in English; UI copy in
  neutral Colombian Spanish.

## Page Sections (Mobile-First Hierarchy)
1. **Header:** Brand name + direct WhatsApp CTA button.
2. **Hero:**
   - H1: "Trámites de tránsito en Manizales y toda Colombia, sin filas ni viajes"
   - Subtitle explaining matrículas, traspasos, and remote handling.
   - Primary WhatsApp CTA + trust micro-badges (Atención en Manizales,
     Cobertura nacional, Proceso transparente, Soporte directo).
3. **Services Grid:** Cards for:
   - Traspaso de vehículo (carro y moto)
   - Matrícula inicial
   - Levantamiento de prenda
   - Traslado de cuenta
   - Toma de improntas y duplicados
   - Each card opens WhatsApp with a service-specific pre-filled message.
4. **National Coverage Block:** Explains how clients in Manizales/Eje Cafetero
   can resolve paperwork for vehicles registered in other cities without
   traveling.
5. **Process Steps (3 steps):**
   - 1. Cotización y validación de requisitos por WhatsApp.
   - 2. Coordinación de documentos e improntas.
   - 3. Gestión en tránsito y entrega del trámite listo.
6. **FAQ Accordion:** Accessible accordion answering common objections
   (timelines, fines/taxes, document safety, remote cities).
7. **Floating WhatsApp Button:** Fixed bottom-right CTA.
8. **Footer:** Location, hours, contact link, and private-service legal
   disclaimer.

## Technical Requirements
- `src/config/business.ts`: Single source of truth for contact info, services,
  FAQs, and `buildWhatsAppUrl(message: string)`.
- `src/utils/tracking.ts`: Typed `window.gtag` wrapper firing a
  `whatsapp_click` event (with service label) on every CTA click.
- **SEO & Speed:** Semantic HTML5, meta tags, Open Graph tags, JSON-LD
  `LocalBusiness` schema, and inline SVGs (no heavy icon libraries).
- **Design Direction:** Clean, trustworthy, high-contrast palette (deep navy +
  crisp white + WhatsApp green exclusively for primary CTAs).
