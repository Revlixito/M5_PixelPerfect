# Umbral · Inmobiliaria

Landing page responsive para una inmobiliaria ficticia (**Umbral**), creada con **React**, **Vite** y **Tailwind CSS v4** usando configuración **CSS-first** (`@import "tailwindcss";` y `@theme`, sin `tailwind.config.js`).

## Qué incluye

- **Sistema de diseño en `@theme`** (`src/index.css`): tokens propios para la paleta (`--color-marca`, `--color-arena`, etc.) y tipografías (`--font-display`, `--font-sans`).
- **Diseño mobile-first**: pensado desde móvil (`360px`) hacia tablet (`768px`, `md:`) y escritorio (`1280px`, `lg:`/`xl:`).
- **Flexbox y Grid**: `flex` para la cabecera, el formulario del hero, el pie de cada tarjeta y el footer; `grid` para las tarjetas de propiedades (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) y las ventajas (`md:grid-cols-3`).
- **Modo oscuro**: activado con `@custom-variant dark (&:where(.dark, .dark *));` y alternado mediante la clase `dark` en `<html>`.

## Comandos

```bash
npm install
npm run dev
npm run build
```

---

## Uso de IA

- **Herramienta y partes generadas**: Se utilizó **Antigravity (Gemini)** como apoyo para configurar `vite.config.js` con `@tailwindcss/vite`, redactar la estructura base de `src/index.css` y `src/App.jsx`, y generar las 4 imágenes de las viviendas en `public/images/`.
- **Prompts relevantes utilizados**:
  1. *"Quiero algo muy simple, para una inmobiliaria, con Tailwind v4 CSS-first (`@import` + `@theme`), responsive de móvil a escritorio, modo oscuro con `dark:` y diseño limpio."*
  2. *"Quiero que sea menos código, una página simple estilo directo como la de Netflix orientada a la inmobiliaria, sin `localStorage` ni cosas que no se piden."*
- **Qué se hizo y decidió a mano**: La creación inicial del proyecto con `npm create vite`, la elección de la temática y estructura minimalista, la revisión del código para eliminar elementos innecesarios (como `localStorage`, `useEffect` o componentes extra) y la adaptación a la metodología exacta de la unidad.
- **Cómo se verificó**: Comprobando el resultado en el navegador con `npm run dev` en móvil (`360px`), tablet (`768px`) y escritorio (`1280px`), probando el cambio entre modo claro y oscuro, y verificando la compilación final con `npm run build`.

## Autopsia

1. **Mantener toda la landing en un único archivo (`src/App.jsx`)**
   - *Por qué es discutible*: Si el proyecto creciera con nuevas secciones, filtros o páginas, tener todo el JSX en un solo componente empeoraría la mantenibilidad.
   - *Alternativa descartada*: Separar `Navbar`, `PropertyCard` y `Footer` en archivos dentro de `src/components/`. Se descartó para evitar sobreingeniería en una landing de una sola vista con ~130 líneas, priorizando la claridad y facilidad de lectura.

2. **Controlar el modo oscuro solo con `classList.toggle('dark')` sin `localStorage`**
   - *Por qué es discutible*: Al recargar el navegador no se recuerda el tema elegido por el usuario y vuelve siempre al modo claro.
   - *Alternativa descartada*: Guardar la preferencia en `localStorage` con `useEffect` y leer `prefers-color-scheme` al inicio. Se descartó para ceñirse estrictamente al patrón visto en la unidad y mantener el código sin lógica adicional innecesaria.
