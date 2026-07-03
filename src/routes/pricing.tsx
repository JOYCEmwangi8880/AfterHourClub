import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SERVICES } from "@/lib/data";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — AfterHourClub" },
      { name: "description", content: "Transparent pricing across every AfterHourClub branch. No booking fees, deposits are optional and always refunded if we cancel." },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  const memberships = [
    {
      name: "Drop-in",
      price: "Pay per visit",
      sub: "Priced per service (see table)",
      features: [
        "Any service on the menu",
        "Free reschedule up to 6h before",
        "Optional refundable deposit",
        "Book any branch — or a home visit",
      ],
      cta: "Book a chair",
      accent: false,
    },
    {
      name: "Club Monthly",
      price: "$220/mo",
      sub: "Best for regulars — cancel anytime",
      features: [
        "2 signature cuts OR 1 colour / month",
        "1 complimentary 30-min add-on / month",
        "10% off all extra services",
        "Priority evening & weekend slots",
        "Roll-over unused visits (30 days)",
      ],
      cta: "Join the club",
      accent: true,
    },
    {
      name: "Club Annual",
      price: "$2,200/yr",
      sub: "≈ $183/mo · 2 months free",
      features: [
        "Everything in Monthly",
        "1 free half-day spa escape / year",
        "Complimentary hot-towel add-on every visit",
        "Guest pass (bring a friend, twice a year)",
        "Priority booking worldwide",
      ],
      cta: "Join annually",
      accent: false,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-gold">Pricing</p>
        <h1 className="mt-2 font-display text-5xl">Simple, transparent, no booking fees.</h1>
        <p className="mt-3 text-muted-foreground">
          Same prices in every branch. Deposits are optional and always applied to your final bill — or refunded if we cancel.
        </p>
      </div>

      {/* Memberships */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {memberships.map((m) => (
          <div key={m.name} className={`rounded-3xl border p-8 ${m.accent ? "border-transparent bg-noir" : "border-border bg-card"}`}>
            <p className={`text-xs uppercase tracking-widest ${m.accent ? "text-gold" : "text-muted-foreground"}`}>{m.name}</p>
            <p className="mt-3 font-display text-4xl">{m.price}</p>
            <p className={`mt-1 text-xs ${m.accent ? "text-cream/70" : "text-muted-foreground"}`}>{m.sub}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {m.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${m.accent ? "text-gold" : "text-foreground"}`} /> {f}
                </li>
              ))}
            </ul>
            <Link to="/book" className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${m.accent ? "bg-gold" : "bg-noir"} hover:opacity-90`}>
              {m.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* Service prices */}
      <div className="mt-16">
        <h2 className="font-display text-3xl">Service pricing</h2>
        <p className="mt-2 text-sm text-muted-foreground">All prices are per session. Duration shown in minutes or hours.</p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Service</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Per hour</th>
                <th className="px-5 py-3">Deposit</th>
                <th className="px-5 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {SERVICES.map((s) => {
                const dur = s.duration >= 60
                  ? `${(s.duration / 60).toFixed(s.duration % 60 ? 1 : 0)} h${s.duration % 60 ? "" : ""}`
                  : `${s.duration} min`;
                const perHour = Math.round((s.price / s.duration) * 60);
                return (
                  <tr key={s.id}>
                    <td className="px-5 py-4 font-medium">{s.name}</td>
                    <td className="px-5 py-4 text-muted-foreground">{s.category}</td>
                    <td className="px-5 py-4 text-muted-foreground">{dur} <span className="opacity-60">({s.duration} min)</span></td>
                    <td className="px-5 py-4 text-muted-foreground">${perHour}/h</td>
                    <td className="px-5 py-4 text-muted-foreground">${s.deposit}</td>
                    <td className="px-5 py-4 text-right font-display text-lg">${s.price}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Prices displayed in USD. Local branches process in local currency at checkout. Payments are coming soon — PayPal, Stripe and Apple Pay are on the way.
        </p>
      </div>
    </div>
  );
}
