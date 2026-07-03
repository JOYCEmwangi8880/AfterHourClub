import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AfterHourClub" },
      { name: "description", content: "Signature cuts, hot-towel shaves, colour and rituals — booked online in seconds at any AfterHourClub branch." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const cats = Array.from(new Set(SERVICES.map((s) => s.category)));
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-gold">The Menu</p>
        <h1 className="mt-2 font-display text-5xl">Services</h1>
        <p className="mt-3 text-muted-foreground">Every service on the menu is bookable online — pick your chair, pick your time, we'll do the rest.</p>
      </div>

      {cats.map((cat) => (
        <div key={cat} className="mt-12">
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="font-display text-2xl">{cat}</h2>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{SERVICES.filter(s => s.category === cat).length} services</p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {SERVICES.filter((s) => s.category === cat).map((s) => (
              <div key={s.id} className="flex gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4">
                <img src={s.image} alt={s.name} className="h-32 w-32 shrink-0 rounded-xl object-cover" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg">{s.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {s.duration} min
                      </p>
                    </div>
                    <p className="shrink-0 font-display text-xl">${s.price}</p>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">Deposit ${s.deposit}</span>
                    <Link to="/services/$id" params={{ id: s.id }} className="inline-flex items-center gap-1 rounded-full bg-noir px-4 py-2 text-xs font-medium text-cream hover:opacity-90">
                      Book <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
