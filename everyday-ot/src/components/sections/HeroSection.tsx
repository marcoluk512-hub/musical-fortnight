import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-6 py-16 shadow-sm sm:px-10"
      aria-labelledby="home-heading"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.15),_transparent_50%)]" />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
            Everyday OT Australia
          </p>
          <h1 id="home-heading" className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Supporting everyday independence, participation, and wellbeing.
          </h1>
          <p className="mt-6 text-lg text-slate-700">
            Everyday OT Australia partners with NDIS and privately funded clients to
            deliver flexible, community-based occupational therapy. We meet people where
            they are—at home, in the community, and online—to create practical strategies
            that enhance daily life.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#referral"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700"
            >
              Make a Referral
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-base font-semibold text-slate-800 transition hover:border-slate-300"
            >
              Explore services
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-emerald-200/40 via-white to-sky-100 blur-3xl" />
          <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Why work with us
            </p>
            <ul className="mt-4 space-y-4 text-slate-700">
              <li className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                Personalised, culturally responsive plans grounded in evidence-based practice.
              </li>
              <li className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                Flexible supports delivered at home, in community settings, or via telehealth.
              </li>
              <li className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                Collaboration with participants, families, support coordinators, and other providers.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
