# Umbral · Inmobiliaria

Landing page responsive para una inmobiliaria residencial ficticia (**Umbral**), construida con **React**, **Vite** y **Tailwind CSS v4** siguiendo la metodología **CSS-first** (`@import "tailwindcss";` y `@theme`, sin `tailwind.config.js`).

## Características principales

- **Configuración CSS-first (Tailwind v4)**: Tokens personalizados de color, tipografía y radio definidos en `src/index.css` mediante `@theme`.
- **Diseño mobile-first**: Maquetado desde móvil (`360px`) hasta tablet (`768px`, `md:`) y escritorio (`1280px`, `lg:`/`xl:`).
- **Flexbox y Grid**:
  - **Flexbox** para alineaciones en una dimensión: barra de navegación (`justify-between`), métricas del hero, etiquetas de cada vivienda, pie de tarjeta y footer.
  - **Grid** para estructuras en rejilla: hero (`lg:grid-cols-12`), catálogo de propiedades (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), sección de método (`md:grid-cols-3`) y formulario de contacto (`lg:grid-cols-2`).
- **Modo oscuro (`dark:`)**: Configurado con `@custom-variant dark (&:where(.dark, .dark *));`, botón toggle en cabecera, persistencia en `localStorage` y detección inicial de `prefers-color-scheme`.
- **Accesibilidad visual**: Contraste WCAG AA en ambos temas, foco visible por teclado (`focus-visible:ring-2` + `outline-hidden`), `motion-safe:` en transiciones y `aria-label` en botones de control.

## Sistema de diseño (`@theme`)

| Token | Uso |
| --- | --- |
| `--font-display` (`Instrument Serif`) | Titulares principales y métricas destacadas |
| `--font-sans` (`Plus Jakarta Sans`) | Texto general, botones y formularios |
| `--color-terracotta-600 / 700 / 400` | Color de marca y hover (adaptado en claro y oscuro) |
| `--color-sand-50 / 100 / 200` | Fondos cálidos, superficies suaves y bordes en modo claro |
| `--color-ink-950 / 900 / 800 / 600 / 300 / 100` | Fondos, bordes y jerarquía de texto en modo claro y oscuro |
| `--radius-card` | Radio uniforme para tarjetas e imágenes |

## Estructura del proyecto

```text
M5_PixelPerfect/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── hero-house.jpg
│       ├── casa-luz.jpg
│       ├── atico-retiro.jpg
│       └── villa-pinar.jpg
├── src/
│   ├── components/
│   │   └── PropertyCard.jsx  # Tarjeta reutilizable de vivienda
│   ├── App.jsx               # Secciones de la landing, tema y formulario
│   ├── index.css             # @import "tailwindcss", @custom-variant dark y @theme
│   └── main.jsx              # Punto de entrada de React
├── index.html
├── package.json
└── vite.config.js            # Plugins react() y tailwindcss()
```

## Cómo ejecutarlo

```bash
# Instalar dependencias
npm install

# Arrancar en desarrollo
npm run dev

# Compilar para producción
npm run build
```

## Declaración de uso de IA

Este proyecto ha contado con asistencia de inteligencia artificial para:
- La configuración inicial de Vite + React + `@tailwindcss/vite` y los tokens en `@theme`.
- La maquetación de los componentes React con utilidades de Tailwind CSS v4 y la redacción del `README.md`.
- La generación de las fotografías arquitectónicas ficticias ubicadas en `public/images/`.

Todo el código ha sido revisado para mantener una estructura sencilla, accesible y fácil de explicar.
