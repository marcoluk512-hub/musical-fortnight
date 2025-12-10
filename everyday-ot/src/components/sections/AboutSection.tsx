export function AboutSection() {
  return (
    <section id="about" className="mt-20" aria-labelledby="about-heading">
      <div className="rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
          About Marco
        </p>
        <h2 id="about-heading" className="mt-3 text-3xl font-semibold text-slate-900">
          Occupational therapy grounded in person-centred, culturally responsive care
        </h2>
        <p className="mt-4 text-lg text-slate-700">
          I am Marco, an Occupational Therapist based in Australia with experience supporting
          adults and young people living with disability, chronic conditions, or age-related
          changes. I partner with NDIS participants, families, and support coordinators to
          navigate services, build on strengths, and promote safe, meaningful participation in
          daily life.
        </p>
        <p className="mt-4 text-slate-700">
          My practice brings together functional capacity assessments, home safety and equipment
          recommendations, and coaching around daily living skills. Above all, I believe in
          listening deeply, collaborating with the entire support network, and using evidence-based
          approaches tailored to each person’s goals and culture.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
            <h3 className="text-base font-semibold text-slate-900">Focus areas</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>Functional capacity assessments and detailed, strengths-based reporting</li>
              <li>Home safety, assistive technology, and equipment recommendations</li>
              <li>Daily living skills coaching for self-care, routines, and community access</li>
              <li>Sensory processing and emotional regulation supports where needed</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
            <h3 className="text-base font-semibold text-slate-900">Values in practice</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>Person-centred goal setting and clear communication</li>
              <li>Collaboration with families, carers, educators, and support workers</li>
              <li>Respect for culture, identity, and community connections</li>
              <li>Commitment to evidence-based, outcome-focused interventions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
