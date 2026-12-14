import { ADVICE_STEPS } from "./advice-data";

export function AdviceStepsSection() {
  return (
    <section aria-labelledby="advice-steps-title" className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="advice-steps-title"
            className="font-heading text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            Your journey in four steps
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            A simple path to follow whether you are buying your first home or your next one.
          </p>
        </header>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {ADVICE_STEPS.map(({ title, text }, index) => (
            <li
              key={title}
              className="relative rounded-2xl bg-white p-5 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200 sm:p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-sky-500 to-sky-400 text-sm font-bold text-white shadow-md shadow-sky-500/30">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy-blue">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
