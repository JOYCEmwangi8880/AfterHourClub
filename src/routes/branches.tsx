import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Clock } from "lucide-react";
import { BRANCHES } from "@/lib/data";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "Branches — AfterHourClub" },
      { name: "description", content: "Find your nearest AfterHourClub — ten branches across Canada, Europe and Oceania." },
    ],
  }),
  component: BranchesPage,
});

function BranchesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-gold">Where to find us</p>
        <h1 className="mt-2 font-display text-5xl">Ten cities, one club.</h1>
        <p className="mt-3 text-muted-foreground">
          Every AfterHourClub branch shares the same chairs, the same music, and the same feeling. Pick the one closest to home — or the one closest to tonight's plans.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BRANCHES.map((b) => (
          <div key={b.id} className="group overflow-hidden rounded-2xl border border-border bg-card">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={b.image} alt={`${b.city} branch`} className="h-full w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest text-gold">{b.country}</p>
              <h3 className="mt-1 font-display text-2xl">{b.city}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" /> {b.address}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" /> {b.hours}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
