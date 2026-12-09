import { aboutParagraphs, profile, skills } from '../data/content'

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="about-heading"
          className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          About me
        </h2>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-700 dark:bg-slate-800">
            <img
              src={profile.profileImage}
              alt={`${profile.name}, ${profile.title}`}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-7 sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Core skills
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((block) => (
              <div
                key={block.title}
                className="h-full rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/40"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {block.title}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-5 text-slate-600 dark:text-slate-400">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
