import { useEffect, useState } from 'react';
import PropertyCard from './components/PropertyCard';

const properties = [
  {
    id: 'casa-luz',
    title: 'Casa Luz',
    location: 'Pozuelo, Madrid',
    price: '485.000 €',
    tag: 'Destacada',
    beds: '3 hab.',
    baths: '2 baños',
    area: '142 m²',
    image: '/images/casa-luz.jpg',
    alt: 'Salón luminoso con ventanales y suelo de roble en Casa Luz',
  },
  {
    id: 'atico-retiro',
    title: 'Ático Retiro',
    location: 'Salamanca, Madrid',
    price: '620.000 €',
    tag: 'Terraza',
    beds: '2 hab.',
    baths: '2 baños',
    area: '110 m²',
    image: '/images/atico-retiro.jpg',
    alt: 'Terraza de ático urbano con vegetación al atardecer en Ático Retiro',
  },
  {
    id: 'villa-pinar',
    title: 'Villa Pinar',
    location: 'Majadahonda, Madrid',
    price: '890.000 €',
    tag: 'Exclusiva',
    beds: '4 hab.',
    baths: '3 baños',
    area: '230 m²',
    image: '/images/villa-pinar.jpg',
    alt: 'Villa minimalista de piedra y cristal rodeada de pinos en Villa Pinar',
  },
];

const steps = [
  {
    num: '01',
    title: 'Valoración honesta',
    desc: 'Estudiamos cada vivienda por su luz, orientación y barrio, sin precios inflados.',
  },
  {
    num: '02',
    title: 'Visitas sin prisas',
    desc: 'Enseñamos una casa cada vez para que puedas recorrerla con calma y resolver dudas.',
  },
  {
    num: '03',
    title: 'Gestión de principio a fin',
    desc: 'Nos ocupamos de arras, notaría y documentación para que firmes con tranquilidad.',
  },
];

function getInitialDark() {
  const saved = localStorage.getItem('theme');
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function App() {
  const [dark, setDark] = useState(getInitialDark);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  function handleRequestVisit(propertyTitle) {
    setSubmitted(false);
    setMessage(`Hola, me gustaría solicitar una visita para ${propertyTitle}.`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setMessage('');
    event.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-sand-50 text-ink-950 font-sans antialiased motion-safe:transition-colors motion-safe:duration-200 dark:bg-ink-950 dark:text-ink-100">
      {/* Cabecera */}
      <header className="sticky top-0 z-20 border-b border-sand-200 bg-sand-50/90 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="font-display text-2xl tracking-tight text-ink-950 outline-hidden focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:text-ink-100 dark:focus-visible:ring-terracotta-400"
          >
            Umbral
            <span className="text-terracotta-600 dark:text-terracotta-400">.</span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 text-sm font-medium text-ink-600 md:flex dark:text-ink-300"
          >
            <a
              href="#propiedades"
              className="rounded-md px-1 py-0.5 outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Propiedades
            </a>
            <a
              href="#metodo"
              className="rounded-md px-1 py-0.5 outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Método
            </a>
            <a
              href="#contacto"
              className="rounded-md px-1 py-0.5 outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-sand-200 bg-white px-3.5 text-xs font-medium text-ink-950 outline-hidden motion-safe:transition active:scale-95 hover:bg-sand-100 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 dark:focus-visible:ring-terracotta-400"
            >
              <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
              <span>{dark ? 'Claro' : 'Oscuro'}</span>
            </button>

            <a
              href="#contacto"
              className="hidden h-10 items-center rounded-full bg-terracotta-600 px-4 text-xs font-semibold text-white outline-hidden motion-safe:transition hover:bg-terracotta-700 focus-visible:ring-2 focus-visible:ring-terracotta-600 sm:inline-flex dark:focus-visible:ring-terracotta-400"
            >
              Visitar
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-sand-200 bg-sand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-600 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300">
                Inmobiliaria residencial · Madrid
              </span>

              <h1 className="mt-5 font-display text-4xl leading-tight text-ink-950 sm:text-5xl xl:text-6xl dark:text-ink-100">
                Casas con luz natural pensadas para vivirlas.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
                Seleccionamos viviendas cuidadas, con buena orientación y barrios tranquilos. Sin catálogos interminables ni visitas con prisa.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#propiedades"
                  className="rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white outline-hidden motion-safe:transition active:scale-95 hover:bg-terracotta-700 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:focus-visible:ring-terracotta-400"
                >
                  Ver viviendas
                </a>
                <a
                  href="#contacto"
                  className="rounded-full border border-sand-200 bg-white px-6 py-3 text-sm font-semibold text-ink-950 outline-hidden motion-safe:transition active:scale-95 hover:bg-sand-100 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 dark:focus-visible:ring-terracotta-400"
                >
                  Hablar con un asesor
                </a>
              </div>

              <dl className="mt-10 flex flex-wrap gap-8 border-t border-sand-200 pt-6 dark:border-ink-800">
                <div>
                  <dt className="text-xs text-ink-600 dark:text-ink-300">
                    Viviendas vendidas
                  </dt>
                  <dd className="font-display text-3xl text-ink-950 dark:text-ink-100">
                    +120
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-600 dark:text-ink-300">
                    Tiempo medio de venta
                  </dt>
                  <dd className="font-display text-3xl text-ink-950 dark:text-ink-100">
                    28 días
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-600 dark:text-ink-300">
                    Valoración clientes
                  </dt>
                  <dd className="font-display text-3xl text-ink-950 dark:text-ink-100">
                    4,9 / 5
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-card border border-sand-200 bg-sand-100 shadow-sm dark:border-ink-800 dark:bg-ink-900">
                <img
                  src="/images/hero-house.jpg"
                  alt="Vivienda mediterránea minimalista con fachada de piedra caliza y luz de tarde"
                  className="aspect-4/3 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Propiedades destacadas */}
        <section
          id="propiedades"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
                Selección actual
              </p>
              <h2 className="mt-1 font-display text-3xl text-ink-950 sm:text-4xl dark:text-ink-100">
                Propiedades destacadas
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-600 dark:text-ink-300">
              Cada vivienda incluye plano acotado, certificado energético y visita privada con nuestro equipo.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onRequestVisit={handleRequestVisit}
              />
            ))}
          </div>
        </section>

        {/* Método */}
        <section
          id="metodo"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
              Cómo trabajamos
            </p>
            <h2 className="mt-1 font-display text-3xl text-ink-950 sm:text-4xl dark:text-ink-100">
              Un proceso claro, sin letra pequeña.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-card border border-sand-200 bg-sand-100/70 p-6 dark:border-ink-800 dark:bg-ink-900"
              >
                <span className="font-display text-3xl text-terracotta-600 dark:text-terracotta-400">
                  {step.num}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink-950 dark:text-ink-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contacto */}
        <section
          id="contacto"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="grid grid-cols-1 gap-10 rounded-card border border-sand-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-2 dark:border-ink-800 dark:bg-ink-900">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
                Contacto
              </p>
              <h2 className="mt-1 font-display text-3xl text-ink-950 sm:text-4xl dark:text-ink-100">
                ¿Agendamos una visita?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                Cuéntanos qué casa quieres ver o si buscas vender la tuya. Respondemos en menos de 24 horas laborables.
              </p>

              <dl className="mt-8 space-y-3 text-sm text-ink-600 dark:text-ink-300">
                <div>
                  <dt className="font-semibold text-ink-950 dark:text-ink-100">
                    Oficina
                  </dt>
                  <dd>Calle de Velázquez 42, Madrid</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-950 dark:text-ink-100">
                    Horario
                  </dt>
                  <dd>Lunes a viernes · 09:30 – 19:00</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-950 dark:text-ink-100">
                    Teléfono
                  </dt>
                  <dd>+34 910 000 123</dd>
                </div>
              </dl>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-ink-950 dark:text-ink-100"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Laura Gómez"
                  className="mt-1.5 w-full rounded-lg border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm text-ink-950 outline-hidden focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:border-ink-800 dark:bg-ink-950 dark:text-ink-100 dark:focus-visible:ring-terracotta-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-ink-950 dark:text-ink-100"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="laura@ejemplo.com"
                  className="mt-1.5 w-full rounded-lg border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm text-ink-950 outline-hidden focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:border-ink-800 dark:bg-ink-950 dark:text-ink-100 dark:focus-visible:ring-terracotta-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-ink-950 dark:text-ink-100"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Me gustaría visitar Casa Luz esta semana..."
                  className="mt-1.5 w-full rounded-lg border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm text-ink-950 outline-hidden focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:border-ink-800 dark:bg-ink-950 dark:text-ink-100 dark:focus-visible:ring-terracotta-400"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white outline-hidden motion-safe:transition active:scale-95 hover:bg-terracotta-700 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:focus-visible:ring-terracotta-400"
              >
                Enviar solicitud
              </button>

              {submitted && (
                <p
                  role="status"
                  className="text-sm font-medium text-terracotta-600 dark:text-terracotta-400"
                >
                  Solicitud recibida. Te contactaremos muy pronto.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-sand-200 dark:border-ink-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-ink-600 sm:flex-row sm:px-6 lg:px-8 dark:text-ink-300">
          <p>© 2026 Umbral Inmobiliaria. Proyecto ficticio de demostración.</p>
          <div className="flex gap-6">
            <a
              href="#propiedades"
              className="rounded-sm outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Propiedades
            </a>
            <a
              href="#metodo"
              className="rounded-sm outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Método
            </a>
            <a
              href="#contacto"
              className="rounded-sm outline-hidden hover:text-ink-950 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:hover:text-ink-100 dark:focus-visible:ring-terracotta-400"
            >
              Contacto
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
