const business = {
  name: "RapidFlow Plumbing",
  phone: "(555) 123-4567",
  email: "info@rapidflowplumbing.com",
  city: "Toronto",
  tagline: "Toronto’s Trusted Plumbers — Fast, Professional, and Guaranteed",
  urgencyLine:
    "Call now for same‑day service. We answer 24/7 for burst pipes, leaks, and emergencies.",
  description:
    "From urgent leaks to stubborn drains and water heater issues, our licensed team shows up fast, diagnoses clearly, and fixes it right with upfront pricing.",
  trustBadges: ["Same‑Day Service", "Upfront Pricing", "Licensed & Insured"],
  services: [
    "Emergency Plumbing",
    "Drain Cleaning",
    "Leak Repairs",
    "Water Heater Services",
    "Toilet & Faucet Repairs",
    "Pipe Installations",
  ],
  benefits: ["Fast Response Times", "Licensed & Experienced", "Transparent Pricing", "Quality Workmanship"],
  testimonials: [
    {
      name: "Sarah M.",
      text: "Quick, professional, and honest. They fixed our leak the same day and the price matched the quote.",
    },
    {
      name: "Daniel R.",
      text: "Our kitchen drain kept clogging. RapidFlow cleared it properly and left the area spotless.",
    },
    {
      name: "Priya K.",
      text: "Excellent from start to finish — on time, friendly, and the repair has held perfectly.",
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="min-w-0">
            <p className="truncate text-xl font-bold text-blue-700">{business.name}</p>
            <p className="text-sm text-slate-500">Trusted local plumbing in {business.city}</p>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <a href={`tel:${business.phone}`} className="text-sm font-medium text-slate-700 hover:text-slate-900">
              {business.phone}
            </a>
          </div>
          <a
            href={`tel:${business.phone}`}
            className="ml-4 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Call Now
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              Local • Reliable • Professional
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              {business.tagline}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">{business.description}</p>
            <p className="mt-3 max-w-xl text-sm font-medium text-blue-700">{business.urgencyLine}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${business.phone}`}
                className="rounded-full bg-blue-700 px-6 py-3 text-center font-semibold text-white hover:bg-blue-800"
              >
                Call {business.phone}
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-300 px-6 py-3 text-center font-semibold text-slate-700 hover:bg-slate-50"
              >
                View Services
              </a>
            </div>

            <ul className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              {business.trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
                  <span className="text-blue-600">★</span>
                  <span className="font-medium">{badge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">24/7 Emergency Plumbing Help</h2>
            <p className="mt-3 text-slate-600">
              Burst pipe? No hot water? We answer around the clock and dispatch quickly.
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Phone</p>
                <p className="font-semibold">{business.phone}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Email</p>
                <p className="font-semibold">{business.email}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Service Area</p>
                <p className="font-semibold">{business.city} and surrounding areas</p>
              </div>
              <a
                href={`tel:${business.phone}`}
                className="block rounded-full bg-blue-700 px-6 py-3 text-center font-semibold text-white hover:bg-blue-800"
              >
                Request Fast Service
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Services
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Plumbing services homeowners rely on
          </h2>
          <p className="mt-4 text-slate-600">
            Hire a pro who shows up on time, respects your home, and explains options before any work begins.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            From emergencies to maintenance, we cover the jobs that keep homes running smoothly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {business.services.map((service) => (
            <div
              key={service}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">{service}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Reliable service for {service.toLowerCase()} with attention to
                quality, speed, and long-term results.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Built on trust, speed, and solid workmanship
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {business.benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{benefit}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Homeowner-friendly service: clear arrival windows, shoe covers, tidy work areas, and approvals before repairs.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Reviews
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            What local customers are saying
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {business.testimonials.map((review) => (
            <div
              key={review.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-amber-500">★★★★★</p>
              <p className="text-slate-600">“{review.text}”</p>
              <p className="mt-4 font-semibold text-slate-900">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold">Need a plumber today? Call now.</h2>
              <p className="mt-4 max-w-xl text-blue-100">
                We prioritize fast response, clear communication, and honest pricing — every visit.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <a
                href={`tel:${business.phone}`}
                className="rounded-full bg-white px-6 py-3 text-center font-semibold text-blue-700"
              >
                Call Now
              </a>
              <a
                href={`mailto:${business.email}`}
                className="rounded-full border border-white px-6 py-3 text-center font-semibold text-white"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {business.name}. All rights reserved.</p>
          <p>
            Serving {business.city} and surrounding areas • {business.phone}
          </p>
        </div>
      </footer>
    </main>
  );
}
