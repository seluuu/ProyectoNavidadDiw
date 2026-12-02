# I Rally & Concentración Histórica Classic Motor

Plataforma web oficial del **I Rally & Concentración Histórica Classic Motor**, desarrollada para la Asociación *Classic Motor Club* (DAW · DIW · Trabajo de Evaluación I · Navidad 2026/2027).

- **Producción (Vercel):** [https://proyecto-navidad-diw.vercel.app/](https://proyecto-navidad-diw.vercel.app/)
- **Repositorio:** [https://github.com/seluuu/ProyectoNavidadDiw](https://github.com/seluuu/ProyectoNavidadDiw)

---

## Descripción del proyecto

Aplicación frontend construida con **Angular 22** usando exclusivamente **Standalone Components**, gestión de estado reactivo mediante **Signals** (`signal` y `computed`) y maquetación propia con **SCSS modular (metodología BEM)**, **Flexbox** y **CSS Grid**, sin frameworks CSS externos.

El diseño visual sigue una estética clásica y técnica inspirada en las pruebas de regularidad histórica (paleta *British Racing Green*, burdeos, cuero envejecido, cromo y papel crema), diseñada bajo enfoque **Mobile-First** (`375px`, `768px` y `1440px`) y verificada con **accesibilidad WCAG AA** y **Lighthouse 100/100/100** (Accesibilidad, Buenas prácticas y SEO).

### Secciones y rutas disponibles

| Sección | Ruta en producción | Descripción |
|---------|--------------------|-------------|
| **Inicio** | [`/`](https://proyecto-navidad-diw.vercel.app/) | Banner principal del evento, bloque reactivo de vehículos destacados y mapa SVG del punto de encuentro en Segovia. |
| **Catálogo interactivo** | [`/catalogo`](https://proyecto-navidad-diw.vercel.app/catalogo) | Listado de 12 vehículos históricos (1924–1984) con filtrado en tiempo real por texto, categoría, año máximo y ordenación mediante Signals. |
| **Ficha técnica** | [`/catalogo/:id`](https://proyecto-navidad-diw.vercel.app/catalogo/bugatti-type-35b-1927) | Vista detallada con fotografía 3:2, especificaciones técnicas (año, categoría, potencia, motor, velocidad máx., peso, propietario) e historial del vehículo. |
| **Itinerario y programa** | [`/itinerario`](https://proyecto-navidad-diw.vercel.app/itinerario) | Cronograma horario completo (`<ol>` + `<time>`), mapa vectorial SVG de las 5 etapas (168 km) y alternativa textual detallada. |
| **Inscripción** | [`/inscripcion`](https://proyecto-navidad-diw.vercel.app/inscripcion) | Formulario reactivo en 3 `fieldset`/`legend` (participante, vehículo y bases legales) con validadores personalizados (DNI/NIE, mayoría de edad y matrícula), resumen accesible de errores y resguardo simulado (`role="status"`). |
| **Guía de estilo** | [`/guia-estilo`](https://proyecto-navidad-diw.vercel.app/guia-estilo) | Documentación viva accesible desde el menú principal con paleta y ratios WCAG, tipografía, matriz de botones, componentes base, espaciados y breakpoints. |
| **Página 404** | `**` | Control de paso 404 con la ruta consultada y enlaces de retorno a las secciones principales. |

---

## Capturas de pantalla

### Escritorio (`1440px`)

| Inicio (`/`) | Catálogo interactivo (`/catalogo`) |
|---|---|
| ![Portada principal en escritorio](docs/screenshots/home-desktop.png) | ![Catálogo filtrable en escritorio](docs/screenshots/catalog-desktop.png) |

| Itinerario y programa (`/itinerario`) | Solicitud de inscripción (`/inscripcion`) |
|---|---|
| ![Cronograma e itinerario en escritorio](docs/screenshots/itinerary-desktop.png) | ![Formulario de inscripción en escritorio](docs/screenshots/registration-desktop.png) |

### Guía de estilo (`1440px`) y vista móvil (`375px`)

| Guía de estilo viva (`/guia-estilo`) | Inicio mobile-first (`375px`) |
|---|---|
| ![Guía de estilo viva en escritorio](docs/screenshots/style-guide-desktop.png) | ![Portada principal en móvil 375px](docs/screenshots/home-mobile.png) |

---

## Stack tecnológico

- **Angular `^22.2.0`**: Standalone Components (`ChangeDetectionStrategy.OnPush`), Router con carga diferida (`loadComponent`), Signals (`signal`, `computed`), Reactive Forms y `HttpClient` (`withFetch()`).
- **TypeScript `~6.0.2`**: modo estricto (`"strict": true`), sin `any` ni `console.*`.
- **SCSS modular**: `@use` (sin `@import`), tokens centralizados en `src/styles/_variables.scss`, BEM puro con anidamiento ≤ 3 niveles, Flexbox y CSS Grid.
- **Vitest `^5.0.0`**: 24 archivos de pruebas unitarias (60 tests en verde).
- **Despliegue**: Vercel con fallback SPA configurado en [`vercel.json`](vercel.json).

---

## Requisitos previos y scripts

- **Node.js**: `24.x` (compatible con `^22.22.3 || ^24.15.0` de Angular CLI 22)
- **npm**: `11.x`

Instalar dependencias:

```bash
npm install
```

| Comando | Descripción |
|---------|-------------|
| `npm start` | Levanta el servidor de desarrollo (`ng serve`) en `http://localhost:4200/`. |
| `npm run build` | Compila el bundle de producción en `dist/classic-motor-rally/browser`. |
| `npm run build:gh-pages` | Compila con `--base-href /ProyectoNavidadDiw/` y genera `404.html` para GitHub Pages. |
| `npm run watch` | Compila en modo desarrollo observando cambios. |
| `npm test` | Ejecuta la suite de pruebas unitarias con Vitest (`ng test`). |

---

## Estructura del proyecto

```text
ProyectoNavidadDiw/
├── angular.json
├── package.json
├── tsconfig.json
├── vercel.json                       # Fallback SPA para despliegue en Vercel
├── docs/
│   └── screenshots/                  # Capturas de producción (1440px y 375px)
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   ├── data/
│   │   ├── itinerary.json            # Cronograma y 5 etapas del rally
│   │   └── vehicles.json             # 12 vehículos históricos con alt descriptivo
│   └── images/
│       ├── hero/                     # Fotografía panorámica del banner principal
│       └── vehicles/                 # 12 fotografías editoriales optimizadas (< 200 KB)
└── src/
    ├── index.html                    # <html lang="es"> + fuentes con display=swap
    ├── main.ts
    ├── styles.scss                   # Punto de entrada global (@use)
    ├── styles/
    │   ├── _variables.scss           # Única fuente de tokens de diseño
    │   ├── _mixins.scss              # respond-to, focus-ring, visually-hidden, container
    │   ├── _reset.scss               # Reset, :focus-visible global y prefers-reduced-motion
    │   ├── _typography.scss          # Escala tipográfica Playfair / Source Sans / IBM Plex Mono
    │   └── _utilities.scss
    └── app/
        ├── app.component.{ts,html,scss,spec.ts}
        ├── app.config.ts             # provideRouter + provideHttpClient
        ├── app.routes.ts             # Rutas lazy (/, /catalogo, /catalogo/:id, /itinerario, /inscripcion, /guia-estilo, **)
        ├── core/
        │   ├── constants/            # event.constants.ts
        │   ├── models/               # vehicle.model.ts, itinerary.model.ts, registration.model.ts
        │   └── services/             # vehicle.service.ts, itinerary.service.ts (Signals)
        ├── layout/
        │   ├── header/
        │   ├── nav/                  # Menú accesible móvil/escritorio (aria-expanded, Escape)
        │   └── footer/
        ├── shared/
        │   ├── components/           # button, card, badge, section-title, form-field, alert, vehicle-card
        │   └── validators/           # dni.validator.ts, adult.validator.ts, plate.validator.ts
        └── pages/
            ├── home/
            ├── catalog/
            ├── catalog-detail/
            ├── itinerary/
            ├── registration/
            ├── style-guide/
            └── not-found/
```

---

## Despliegue y verificación de calidad

- **URL pública en producción:** [https://proyecto-navidad-diw.vercel.app/](https://proyecto-navidad-diw.vercel.app/)
- **Fallback SPA (`vercel.json`):** recarga directa verificada con HTTP `200 OK` en `/`, `/catalogo`, `/catalogo/bugatti-type-35b-1927`, `/itinerario`, `/inscripcion`, `/guia-estilo` y rutas 404 personalizadas, con carga completa de JSON e imágenes y 0 errores de consola.
- **Pruebas unitarias:** `60/60` tests en verde (`24/24` archivos).
- **Auditoría Lighthouse:** `100/100` en Accesibilidad, `100/100` en Buenas prácticas y `100/100` en SEO en las 6 rutas principales.
- **Control de versiones:** historial repartido entre el `2026-11-24` y el `2026-12-02` en la rama `main` (`22` commits descriptivos previos a este cierre de documentación).
