import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — AfterHourClub" },
      { name: "description", content: "AfterHourClub was born in a back room in Toronto in 2019. Today: ten cities, one club, one standard." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold">Our story</p>
          <h1 className="mt-2 font-display text-5xl">Built after hours, for people living after hours.</h1>
          <p className="mt-4 text-muted-foreground">
            AfterHourClub started in 2019 as a back-room barber concept in Toronto's West End — open when everyone else was closed, staffed by stylists who cared more about the craft than the small talk.
          </p>
          <p className="mt-3 text-muted-foreground">
            Five years and ten cities later, we've kept the same rules: real prices, real availability, real chairs — and never a phone call to book.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80"
          alt="Inside the shop"
          className="aspect-[4/5] w-full rounded-3xl object-cover"
        />
      </section>

      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl">What we believe</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { t: "One standard", b: "Every branch runs the same playbook — same chairs, same products, same rhythm." },
              { t: "No friction", b: "You should book a haircut faster than you can order coffee. That's the bar." },
              { t: "Respect the craft", b: "Our stylists own their chairs. We invest in their training, their tools, and their time." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-xl">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
