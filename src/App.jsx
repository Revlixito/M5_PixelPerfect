import { useState } from 'react';
//Declaracion de variables
const casas = [
  {
    titulo: 'Casa Luz',
    zona: 'Pozuelo · 142 m² · 3 hab.',
    precio: '485.000 €',
    imagen: '/images/casa-luz.jpg',
  },
  {
    titulo: 'Ático Retiro',
    zona: 'Salamanca · 110 m² · 2 hab.',
    precio: '620.000 €',
    imagen: '/images/atico-retiro.jpg',
  },
  {
    titulo: 'Villa Pinar',
    zona: 'Majadahonda · 230 m² · 4 hab.',
    precio: '890.000 €',
    imagen: '/images/villa-pinar.jpg',
  },
];
//Recuadro ventajas
const ventajas = [
  {
    titulo: 'Visitas privadas',
    texto: 'Recorre cada vivienda sin prisas ni grupos.',
  },
  {
    titulo: 'Precio real',
    texto: 'Valoraciones transparentes, sin cifras infladas.',
  },
  {
    titulo: 'Todo incluido',
    texto: 'Te acompañamos desde la primera visita hasta notaría.',
  },
];

export default function App() {
  const [enviado, setEnviado] = useState(false);

  function toggleTema() {
    document.documentElement.classList.toggle('dark');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setEnviado(true);
    e.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-arena text-neutral-900 font-sans dark:bg-neutral-950 dark:text-neutral-100">
      {/* Hero estilo directo con navbar integrada */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/hero-house.jpg"
          alt="Vivienda luminosa de estilo mediterráneo"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-28">
          <header className="flex items-center justify-between">
            <span className="font-display text-3xl tracking-tight">
              Umbral<span className="text-marca-claro">.</span>
            </span>

            <button
              type="button"
              onClick={toggleTema}
              aria-label="Cambiar tema claro u oscuro"
              className="cursor-pointer rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white outline-hidden transition hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white"
            >
              Cambiar tema
            </button>
          </header>

          <div className="mx-auto mt-16 max-w-2xl text-center lg:mt-24">
            <h1 className="font-display text-4xl leading-tight sm:text-5xl xl:text-6xl">
              Encuentra tu próxima casa sin rodeos.
            </h1>
            <p className="mt-4 text-base text-neutral-200 sm:text-lg">
              Viviendas seleccionadas con luz natural en Madrid. Déjanos tu correo y te enviamos las visitas disponibles esta semana.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <input
                type="email"
                required
                aria-label="Tu correo electrónico"
                placeholder="tu@correo.com"
                className="w-full rounded-lg border border-white/25 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-neutral-300 outline-hidden focus-visible:ring-2 focus-visible:ring-marca-claro sm:max-w-xs"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-marca px-6 py-3 text-sm font-semibold text-white outline-hidden transition active:scale-95 hover:bg-marca-hover focus-visible:ring-2 focus-visible:ring-white"
              >
                Quiero visitar →
              </button>
            </form>

            {enviado && (
              <p className="mt-3 text-sm font-medium text-marca-claro">
                ¡Recibido! Te escribimos hoy mismo.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Catálogo corto de propiedades */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="font-display text-3xl sm:text-4xl">
          Casas disponibles ahora
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {casas.map((casa) => (
            <article
              key={casa.titulo}
              className="group overflow-hidden rounded-xl border border-arena-borde bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
            >
              <img
                src={casa.imagen}
                alt={casa.titulo}
                className="aspect-4/3 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-display text-2xl">{casa.titulo}</h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300">
                    {casa.zona}
                  </p>
                </div>
                <span className="text-base font-bold text-marca dark:text-marca-claro">
                  {casa.precio}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3 motivos simples */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ventajas.map((item) => (
            <div
              key={item.titulo}
              className="rounded-xl border border-arena-borde bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <h3 className="text-lg font-semibold">{item.titulo}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {item.texto}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-arena-borde dark:border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-600 sm:flex-row sm:px-6 lg:px-8 dark:text-neutral-400">
          <p>© 2026 Umbral Inmobiliaria</p>
          <p>Calle de Velázquez 42, Madrid · +34 910 000 123</p>
        </div>
      </footer>
    </div>
  );
}
