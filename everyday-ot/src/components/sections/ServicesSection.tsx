const services = [
  {
    title: "Functional Capacity Assessments (FCA)",
    description:
      "Thorough assessments and reports that highlight strengths, challenges, and practical recommendations to inform NDIS planning and reviews.",
  },
  {
    title: "Home safety & assistive technology",
    description:
      "Evidence-based home safety assessments, equipment prescriptions, and training to support safe mobility, transfers, and everyday routines.",
  },
  {
    title: "Daily living skills & routines",
    description:
      "Coaching around self-care, meal preparation, household management, and community participation to build confidence and independence.",
  },
  {
    title: "Sensory & emotional regulation supports",
    description:
      "Collaborative strategies to understand sensory preferences, reduce overwhelm, and create calm, meaningful daily experiences.",
  },
  {
    title: "Support for families & teams",
    description:
      "Education, practical resources, and mentoring for families, carers, support workers, and support coordinators to ensure consistent approaches.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="mt-20" aria-labelledby="services-heading">
      <div className="flex flex-col gap-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
            Everyday OT Australia services
          </p>
          <h2 id="services-heading" className="mt-3 text-3xl font-semibold text-slate-900">
            Practical, collaborative supports for NDIS and privately funded clients
          </h2>
          <p className="mt-4 text-slate-700">
            Services are available for NDIS participants (Self-Managed, Plan-Managed, NDIA-Managed) and privately funded clients. We are happy to liaise with support coordinators, plan managers, allied health teams, and other providers to ensure cohesive care.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-slate-700">{service.description}</p>
            </article>
          ))}
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 text-slate-800">
          <p className="font-semibold">Funding pathways</p>
          <p className="mt-2 text-sm">
            Supports can be accessed via NDIS Self-Managed, Plan-Managed, or NDIA-Managed plans, as well as private funding. Please reach out if you need guidance on referral information or collaboration with support coordinators and plan managers.
          </p>
        </div>
      </div>
    </section>
  );
}
