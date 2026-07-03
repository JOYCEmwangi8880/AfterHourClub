import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Check, Calendar, MapPin, User, Mail, Phone, CreditCard, Copy, X } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { getBookings, cancelBooking, type Booking } from "@/lib/bookings";

export const Route = createFileRoute("/confirmation")({
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Booking Confirmed — AfterHourClub" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Confirmation,
});

function Confirmation() {
  const { id } = Route.useSearch();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (!id) return;
    const b = getBookings().find((x) => x.id === id);
    setBooking(b ?? null);
  }, [id]);

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl">Booking not found</h1>
        <p className="mt-2 text-muted-foreground">The link may have expired or the booking was cancelled.</p>
        <Link to="/book" className="mt-6 inline-flex rounded-full bg-noir px-6 py-3 text-sm text-cream">Book again</Link>
      </div>
    );
  }

  const ref = booking.id.slice(0, 8).toUpperCase();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
        <div className="flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gold">
            <Check className="h-7 w-7 text-ink" />
          </span>
          <p className="mt-4 text-xs uppercase tracking-widest text-gold">You're booked</p>
          <h1 className="mt-2 font-display text-4xl">See you {format(new Date(booking.date), "EEEE, d MMM")}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            A confirmation with your booking reference has been prepared for <b>{booking.email}</b>.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-secondary/50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Booking reference</p>
              <p className="font-display text-2xl">{ref}</p>
            </div>
            <button
              onClick={() => { navigator.clipboard.writeText(ref); toast.success("Reference copied"); }}
              className="inline-flex items-center gap-1 rounded-full border border-input px-3 py-1.5 text-xs hover:bg-muted"
            >
              <Copy className="h-3 w-3" /> Copy
            </button>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Row icon={<Calendar className="h-4 w-4" />} label="When" value={`${format(new Date(booking.date), "EEEE, d MMM yyyy")} at ${booking.time}`} />
          <Row icon={<MapPin className="h-4 w-4" />} label="Where" value={`${booking.branchCity}`} />
          <Row icon={<User className="h-4 w-4" />} label="Guest" value={booking.fullName} />
          <Row icon={<Mail className="h-4 w-4" />} label="Email" value={booking.email} />
          <Row icon={<Phone className="h-4 w-4" />} label="Phone" value={booking.phone} />
          <Row icon={<CreditCard className="h-4 w-4" />} label="Deposit" value={`$${booking.deposit} · ${booking.depositMethod === "on-arrival" ? "On arrival" : "Link emailed"}`} />
        </dl>

        <div className="mt-6 rounded-2xl border border-border p-5">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Service</p>
          <p className="mt-1 font-display text-xl">{booking.serviceName}</p>
          <p className="mt-1 text-sm text-muted-foreground">Total: ${booking.price} USD (deposit ${booking.deposit})</p>
        </div>

        {booking.depositMethod === "link-later" && (
          <div className="mt-6 rounded-2xl bg-noir p-5 text-cream">
            <p className="text-xs uppercase tracking-widest text-gold">Deposit</p>
            <p className="mt-2 text-sm text-cream/80">
              A secure deposit link (${booking.deposit} USD) will be emailed to you shortly. Payments are coming soon — PayPal, Stripe and Apple Pay. Skip it entirely and pay on arrival if you prefer.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <button
            onClick={() => {
              cancelBooking(booking.id);
              toast.success("Booking cancelled");
              setBooking(null);
            }}
            className="inline-flex items-center gap-1 rounded-full border border-input px-4 py-2 text-sm hover:bg-muted"
          >
            <X className="h-4 w-4" /> Cancel booking
          </button>
          <Link to="/book" className="rounded-full bg-noir px-6 py-2.5 text-sm text-cream hover:opacity-90">
            Book another
          </Link>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-4">
      <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">{icon} {label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
