import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Scissors, Star, Sparkles, Clock, ShieldCheck } from "lucide-react";
import { SERVICES, BRANCHES } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AfterHourClub — Modern Grooming, Booked in Seconds" },
      { name: "description", content: "One club. Ten cities. Book your chair at AfterHourClub — modern grooming for people who live after hours." },
      { property: "og:title", content: "AfterHourClub — Modern Grooming" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=80" },
    ],
  }),
  component: Home,
});

function Home() {
  const popular = SERVICES.filter((s) => s.popular);
  return (
    <div>
      {/* HERO with video */}
      <section className="relative overflow-hidden bg-noir">
        <video
          autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1920&q=80"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        >
          <source src="https://cdn.coverr.co/videos/coverr-a-barber-cutting-hair-2966/1080p.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 gradient-noir opacity-70" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-7 text-cream">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-3 py-1 text-xs uppercase tracking-widest text-gold">
              <Sparkles className="h-3.5 w-3.5" /> Est. 2019 · Ten cities, one club
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Modern grooming, <span className="text-gold italic">booked in seconds.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/80">
              AfterHourClub is a boutique grooming house with ten branches across Canada, Europe and Oceania. Pick a chair, pick a time — no calls, no queues, no small talk unless you want it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:opacity-90">
                Book a chair <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-medium text-cream hover:bg-cream/10">
                View services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-cream/70">
              <div className="flex items-center gap-2"><Star className="h-4 w-4 fill-gold text-gold" /> 4.9 · 12,400+ reviews</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> No booking fees</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> Open late, most nights</div>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=1000&q=80"
                alt="Barber at work"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 hidden w-64 rounded-2xl bg-background p-4 shadow-xl md:block">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Next available</p>
                <p className="mt-1 font-display text-lg">Today · 7:30 PM</p>
                <p className="text-xs text-muted-foreground">Ossington, Toronto</p>
                <Link to="/book" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold hover:underline">
                  Grab this slot <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {[
            { k: "10", l: "Branches worldwide" },
            { k: "60s", l: "Average booking time" },
            { k: "4.9★", l: "Guest rating" },
            { k: "24/7", l: "Online booking" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-3xl md:text-4xl">{s.k}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold">The Menu</p>
            <h2 className="mt-2 font-display text-4xl">Signature services</h2>
            <p className="mt-2 max-w-lg text-muted-foreground">Hand-crafted by our master stylists. Pick a service, pick a chair, pick a time.</p>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm font-medium hover:text-gold">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.concat(SERVICES.slice(0, 3 - popular.length)).slice(0, 3).map((s) => (
            <Link
              key={s.id}
              to="/services/$id"
              params={{ id: s.id }}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.image} alt={s.name} className="h-full w-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.category} · {s.duration} min</p>
                <h3 className="mt-1 font-display text-xl">{s.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-medium">From ${s.price}</p>
                  <span className="inline-flex items-center gap-1 text-sm text-gold group-hover:underline">
                    Book <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-gold">How it works</p>
            <h2 className="mt-2 font-display text-4xl">Three taps to your chair</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Scissors, title: "Pick a service", body: "Cut, colour, shave or ritual — everything on our menu, with real prices and durations." },
              { icon: Calendar, title: "Pick a time", body: "Live availability at every branch. Reschedule anytime with your booking code — no calls." },
              { icon: MapPin, title: "Walk in ready", body: "Get a confirmation with your stylist and address. Deposit is optional and always refundable." },
            ].map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-noir text-gold">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Step 0{i + 1}</p>
                </div>
                <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold">Branches</p>
            <h2 className="mt-2 font-display text-4xl">Ten cities, one club.</h2>
          </div>
          <Link to="/branches" className="inline-flex items-center gap-1 text-sm font-medium hover:text-gold">
            All branches <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {BRANCHES.slice(0, 10).map((b) => (
            <div key={b.id} className="group relative overflow-hidden rounded-2xl">
              <img src={b.image} alt={b.city} className="aspect-[4/5] w-full object-cover transition group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-cream">
                <p className="font-display text-lg leading-tight">{b.city}</p>
                <p className="text-[10px] uppercase tracking-widest text-cream/70">{b.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-noir py-20 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs uppercase tracking-widest text-gold">Guest book</p>
          <h2 className="mt-2 font-display text-4xl">A community that comes back.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { name: "Sofia L.", city: "Berlin", quote: "The booking flow is genuinely 60 seconds. Cut was even faster to fall in love with." , img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" },
              { name: "Aidan M.", city: "Dublin", quote: "My third club city and it feels the same every time — sharp, calm, on time." , img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
              { name: "Maya K.", city: "Amsterdam", quote: "Rescheduled twice with one tap. Zero guilt, zero phone calls. Bliss." , img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
            ].map((t) => (
              <figure key={t.name} className="rounded-2xl border border-cream/10 bg-cream/5 p-6">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold" />)}
                </div>
                <blockquote className="mt-4 font-display text-lg leading-snug">"{t.quote}"</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-cream/60">{t.city}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="overflow-hidden rounded-3xl gradient-gold p-10 md:p-16">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-4xl text-ink md:text-5xl">Your chair is one tap away.</h2>
              <p className="mt-3 max-w-md text-ink/80">Pick your service, pick your city, pick your time. See you after hours.</p>
            </div>
            <div className="md:justify-self-end">
              <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-noir px-8 py-4 text-base font-semibold text-cream hover:opacity-90">
                Book now <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
