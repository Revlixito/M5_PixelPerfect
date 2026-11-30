export default function PropertyCard({ property, onRequestVisit }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-sand-200 bg-white shadow-xs motion-safe:transition motion-safe:duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-ink-800 dark:bg-ink-900">
      <div className="relative aspect-4/3 overflow-hidden bg-sand-100 dark:bg-ink-800">
        <img
          src={property.image}
          alt={property.alt}
          className="h-full w-full object-cover motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 rounded-full bg-sand-50/90 px-3 py-1 text-xs font-semibold text-ink-950 backdrop-blur-xs dark:bg-ink-950/90 dark:text-ink-100">
          {property.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-ink-600 dark:text-ink-300">
            {property.location}
          </p>
          <h3 className="mt-1 font-display text-2xl text-ink-950 motion-safe:transition group-hover:text-terracotta-600 dark:text-ink-100 dark:group-hover:text-terracotta-400">
            {property.title}
          </h3>

          <ul className="mt-4 flex flex-wrap gap-2 text-xs text-ink-600 dark:text-ink-300">
            <li className="rounded-md bg-sand-100 px-2.5 py-1 dark:bg-ink-800">
              {property.beds}
            </li>
            <li className="rounded-md bg-sand-100 px-2.5 py-1 dark:bg-ink-800">
              {property.baths}
            </li>
            <li className="rounded-md bg-sand-100 px-2.5 py-1 dark:bg-ink-800">
              {property.area}
            </li>
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-sand-200 pt-4 dark:border-ink-800">
          <span className="text-lg font-bold text-ink-950 dark:text-ink-100">
            {property.price}
          </span>
          <a
            href="#contacto"
            onClick={() => onRequestVisit(property.title)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold text-terracotta-600 outline-hidden hover:text-terracotta-700 focus-visible:ring-2 focus-visible:ring-terracotta-600 dark:text-terracotta-400 dark:focus-visible:ring-terracotta-400"
          >
            Pedir visita
            <span
              aria-hidden="true"
              className="motion-safe:transition motion-safe:group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
