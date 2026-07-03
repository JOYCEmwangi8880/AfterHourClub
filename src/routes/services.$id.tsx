import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Clock, Tag, CreditCard, ArrowLeft } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { BookingForm } from "@/components/booking-form";

export const Route = createFileRoute("/services/$id")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.id === params.id);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.service.name} — AfterHourClub` },
          { name: "description", content: loaderData.service.description },
          { property: "og:image", content: loaderData.service.image },
        ]
      : [{ title: "Service — AfterHourClub" }],
  }),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  return (
    <div>
      <div className="relative h-72 overflow-hidden bg-noir md:h-96">
        <img src={service.image} alt={service.name} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-8 sm:px-6">
          <Link to="/services" className="mb-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-cream/70 hover:text-gold">
            <ArrowLeft className="h-3 w-3" /> All services
          </Link>
          <p className="text-xs uppercase tracking-widest text-gold">{service.category}</p>
          <h1 className="mt-2 font-display text-5xl text-cream md:text-6xl">{service.name}</h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5">
        <aside className="lg:col-span-2">
          <p className="text-muted-foreground">{service.description}</p>
          <div className="mt-6 divide-y divide-border rounded-2xl border border-border">
            <Row icon={<Clock className="h-4 w-4" />} label="Duration" value={`${service.duration} minutes`} />
            <Row icon={<Tag className="h-4 w-4" />} label="Price" value={`$${service.price} USD`} />
            <Row icon={<CreditCard className="h-4 w-4" />} label="Deposit" value={`$${service.deposit} (optional)`} />
          </div>

          <div className="mt-6 rounded-2xl bg-secondary/50 p-5">
            <p className="text-xs uppercase tracking-widest text-gold">Good to know</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• Free reschedule up to 6 hours before your slot.</li>
              <li>• Deposits are always refundable if we cancel.</li>
              <li>• Booking confirmation is sent by email — no account needed.</li>
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-3" id="book">
          <BookingForm service={service} />
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">{icon} {label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
