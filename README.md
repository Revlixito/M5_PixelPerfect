# Umbral · Inmobiliaria

Landing page sencilla para una inmobiliaria ficticia (**Umbral**), creada con **React**, **Vite** y **Tailwind CSS v4** usando configuración **CSS-first** (`@import "tailwindcss";` y `@theme`, sin `tailwind.config.js`).

## Qué cumple del temario (Unidad 5)

- **CSS-first**: Tokens propios (`--color-marca`, `--color-arena`, `--font-display`, `--font-sans`) definidos en `src/index.css` con `@theme`.
- **Mobile-first**: Adaptada desde móvil (`360px`) a tablet (`768px`, `md:`) y escritorio (`1280px`, `lg:`/`xl:`).
- **Flexbox y Grid**:
  - **Flexbox**: cabecera (`justify-between`), formulario del hero, pie de cada tarjeta y footer.
  - **Grid**: tarjetas de viviendas (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) y bloque de ventajas (`md:grid-cols-3`).
- **Modo oscuro**: Configurado con `@custom-variant dark (&:where(.dark, .dark *));` y botón en cabecera que alterna la clase `dark` en `<html>`.
- **Accesibilidad visual**: Contraste AA en ambos temas, `focus-visible:ring-2`, `outline-hidden`, `cursor-pointer` en botones y `alt` en imágenes.

## Estructura

```text
M5_PixelPerfect/
├── public/images/      # Fotografías de las viviendas
├── src/
│   ├── App.jsx         # Landing page completa
│   ├── index.css       # @import "tailwindcss", @custom-variant dark y @theme
│   └── main.jsx        # Entrada de React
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

## Declaración de uso de IA

Este proyecto contó con asistencia de IA para configurar Vite + Tailwind v4, maquetar `src/App.jsx`, redactar este `README.md` y generar las imágenes en `public/images/`.
