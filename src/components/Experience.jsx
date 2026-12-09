import { experience } from '../data/content'

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="experience-heading"
          className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Experience
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
          Professional experience across data operations, business analytics, marketing, research, and program management.
        </p>

        <ol className="mt-12 space-y-6">
          {experience.map((job, index) => (
            <li key={job.company + job.period}>
              <article className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                      {job.company}
                      {job.type && (
                        <span className="ml-2 inline-flex rounded-full border border-slate-200 px-2 py-0.5 text-xs font-medium normal-case text-slate-500 dark:border-slate-700 dark:text-slate-400">
                          {job.type}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--color-accent)]">{job.role}</p>
                  </div>
                  <p className="shrink-0 text-sm font-medium text-slate-500 dark:text-slate-400">
                    {job.period}
                  </p>
                </div>
                <div>
                  {Array.isArray(job.summary) ? (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {job.summary.map((point, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="text-[var(--color-accent)] font-semibold">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {job.summary}
                    </p>
                  )}
                </div>
                {index < experience.length - 1 && (
                  <span className="sr-only">Next role below</span>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
