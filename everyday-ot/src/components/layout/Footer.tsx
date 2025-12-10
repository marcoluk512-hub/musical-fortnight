export function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-100" aria-label="Footer">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold">Everyday OT Australia</p>
            <p className="mt-2 text-sm text-slate-300">
              ABN: 00 000 000 000 (placeholder) <br /> Sydney, NSW
            </p>
            <p className="mt-4 text-sm text-slate-300">
              This website provides general information only and is not emergency or crisis support. If you are in crisis, please contact 000 or Lifeline on 13 11 14.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide">Contact</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-300">
              <li>Email: <a href="mailto:hello@everydayot.com.au" className="underline">hello@everydayot.com.au</a></li>
              <li>Phone: <a href="tel:+61000000000" className="underline">(02) 0000 0000</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide">Important links</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-200 underline hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-200 underline hover:text-white">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Everyday OT Australia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
