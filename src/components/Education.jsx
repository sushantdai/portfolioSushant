import { education } from '../data/content'

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 py-12 sm:py-16"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="education-heading"
          className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Education
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <article
              key={`${item.institution}-${item.degree}`}
              className="flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
            >
              <img
                src={item.logo}
                alt={`${item.institution} logo`}
                className="h-14 w-14 shrink-0 rounded-lg border border-slate-200 bg-white p-1 object-contain dark:border-slate-700"
                loading="lazy"
              />
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold leading-snug text-slate-900 dark:text-white">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {item.institution} · {item.location}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.year}
                  {item.distinction && ` · ${item.distinction}`}
                </p>
                {item.focus && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.focus}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
