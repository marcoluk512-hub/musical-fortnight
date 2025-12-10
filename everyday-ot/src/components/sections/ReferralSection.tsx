import { ReferralForm } from "@/components/sections/ReferralForm";

export function ReferralSection() {
  return (
    <section id="referral" className="mt-20" aria-labelledby="referral-heading">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
          Referral & contact
        </p>
        <h2 id="referral-heading" className="mt-3 text-3xl font-semibold text-slate-900">
          Share referral details securely
        </h2>
        <p className="mt-4 text-slate-700">
          Please complete the form below with as much detail as possible so we can respond quickly. If you prefer to speak with us first, email <a className="text-sky-700 underline" href="mailto:hello@everydayot.com.au">hello@everydayot.com.au</a> or call (02) 0000 0000. We aim to reply within two business days.
        </p>
      </div>
      <div className="mt-10">
        <ReferralForm />
      </div>
    </section>
  );
}
