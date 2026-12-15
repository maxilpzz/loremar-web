# Apartamentos Loremar — Portocolom, Mallorca

Sitio web oficial rediseñado para **Apartamentos Loremar** (Carrer de la Gavina 21, 07670 Portocolom, Mallorca — a 50 m de la playa de Cala Marçal).

- **Vista en vivo (GitHub Pages):** https://maxilpzz.github.io/loremar-web/
- **Sitio estático puro:** HTML5 semántico, CSS modular (*Balearic Editorial Luxury*) y JavaScript vanilla sin dependencias de compilación.

## Qué incluye
- **Identidad visual y logotipo vectorial** (`img/logo-loremar.svg`, `img/logo-loremar-light.svg`, `img/favicon.svg`) junto con visuales editoriales propios (`img/portocolom-map.webp`, `img/mediterranean-still-life.webp`, `img/og-loremar.jpg`).
- **Páginas dedicadas por apartamento** (`loremar-1.html`, `loremar-2.html`, `loremar-3.html`) con URL propia compartible, galería completa de 10 fotos con Lightbox, ficha técnica, calculadora preseleccionada y JSON-LD `VacationRental` individual.
- **Trilingüe (ES / EN / DE)** con detección automática, persistencia y sincronización de parámetro `?lang=` entre páginas.
- **Calculadora interactiva de estancias** con tarifas por temporada, suplemento por adulto adicional, estimación transparente de ecotasa balear y envío directo por WhatsApp o email.
- **Guía local de Portocolom y mapa dual (*Mapa ilustrado* / *Mapa interactivo*):** mapa editorial ilustrado + mapa interactivo real gratuito con Leaflet + OpenStreetMap (sin API key) y pestañas de playas, excursiones y mercados semanales.
- **Normas de la casa, reserva directa transparente y guía imprimible PDF** (`guia-loremar.html`) lista para guardar en PDF o entregar a los huéspedes.
- **SEO técnico, local y GEO:** JSON-LD `@graph` (`LodgingBusiness` / `VacationRental`, `Accommodation`, `FAQPage`, `WebSite`, `BreadcrumbList`), OpenGraph, Twitter Card, `hreflang`, `sitemap.xml`, `robots.txt`, `site.webmanifest` y `llms.txt`.
- **Calidad automatizada:** suite de 29 tests Playwright E2E/SEO/responsive (`tests/site.spec.js`) ejecutada en GitHub Actions (`.github/workflows/ci.yml`).
