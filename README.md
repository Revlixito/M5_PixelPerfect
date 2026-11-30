# Umbral · Inmobiliaria

Landing page responsive para la inmobiliaria ficticia **Umbral**, desarrollada con **React**, **Vite** y **Tailwind CSS v4** siguiendo una configuración **CSS-first** (`@import "tailwindcss";` y `@theme`, sin `tailwind.config.js`).

## Decisiones técnicas y diseño

- **Sistema de diseño en `@theme`** ([`src/index.css`](src/index.css)):
  - Paleta propia (`--color-marca`, `--color-marca-hover`, `--color-marca-claro`, `--color-arena`, `--color-arena-borde`) pensada para mantener contraste legible tanto en modo claro como en modo oscuro.
  - Tipografías personalizadas (`--font-display` con *Instrument Serif* para titulares y `--font-sans` con *Plus Jakarta Sans* para el cuerpo).
- **Maquetación mobile-first**:
  - Diseñado partiendo de móvil (`360px`), adaptando el formulario del hero (`sm:flex-row`) y las rejillas en tablet (`768px`, `md:`) y escritorio (`1280px`, `lg:`/`xl:`).
- **Flexbox y Grid**:
  - **Flexbox**: cabecera (`justify-between`), barra de captación de correo en el hero, pie de cada tarjeta (`flex items-center justify-between`) y footer.
  - **Grid**: catálogo de viviendas (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) y bloque de ventajas (`md:grid-cols-3`).
- **Modo oscuro**:
  - Configurado con `@custom-variant dark (&:where(.dark, .dark *));` y controlado desde el botón de cabecera mediante `document.documentElement.classList.toggle('dark')`.

## Estructura

```text
M5_PixelPerfect/
├── public/images/      # Fotografías de las viviendas
├── src/
│   ├── App.jsx         # Estructura de la landing, estado del formulario y toggle de tema
│   ├── index.css       # @import "tailwindcss", @custom-variant dark y @theme
│   └── main.jsx        # Punto de entrada de React
├── index.html
├── package.json
└── vite.config.js      # Plugins react() y tailwindcss()
```

## Comandos

```bash
npm install
npm run dev
npm run build
```

---

## Uso de IA

- **Rol de la IA y herramienta**: Se utilizó **Antigravity (Gemini)** como asistente de apoyo durante el desarrollo para acelerar la escritura de utilidades de Tailwind v4, resolver dudas sobre el funcionamiento interno de `@theme` y la cascada de `dark:`, y generar las 4 imágenes de las propiedades en `public/images/`.
- **Prompts relevantes utilizados**:
  1. *"Quiero hacer una landing page sencilla para una inmobiliaria con Tailwind CSS v4 (CSS-first con `@import` y `@theme`), responsive de móvil a escritorio y modo oscuro."*
  2. *"Quiero reducir el código a una estructura directa y simple orientada a la inmobiliaria, sin `localStorage` ni lógica que no se pide en la unidad."*
- **Trabajo realizado y decisiones propias**:
  - Creación e inicialización del proyecto con Vite y gestión del repositorio en GitHub.
  - Definición de la temática, estructura visual minimalista y ajuste estricto a los contenidos de la Unidad 5 (eliminando código innecesario como `localStorage`, `useEffect` o componentes redundantes).
  - Revisión y comprensión de cada bloque de estilos, tokens y comportamiento de `dark:`.
- **Verificación**: Prueba manual en el navegador con `npm run dev` en `360px`, `768px` y `1280px`, comprobación del cambio claro/oscuro y verificación final con `npm run build`.

## Autopsia

1. **Unificar toda la landing en `src/App.jsx` en lugar de dividirla en subcomponentes**
   - *Por qué es discutible*: Si la web creciera con nuevas vistas, filtros o más secciones, concentrar toda la interfaz en un único archivo dificultaría su escalabilidad.
   - *Alternativa descartada*: Separar `Navbar`, `PropertyCard` y `Footer` en `src/components/`. Se descartó porque para una landing de una sola vista con 3 tarjetas y 3 bloques informativos resulta más claro y mantenible tenerlo todo en un único archivo legible.

2. **Alternar el modo oscuro solo con `classList.toggle('dark')` sin persistencia**
   - *Por qué es discutible*: Al recargar la página el navegador vuelve al tema claro por defecto en lugar de recordar la elección del usuario.
   - *Alternativa descartada*: Guardar la preferencia en `localStorage` junto con `useEffect` y leer `prefers-color-scheme`. Se descartó para evitar complejidad innecesaria en JavaScript y ceñirse al patrón visto en clase.
