import { createFileRoute } from "@tanstack/react-router";
import { BookingForm } from "@/components/booking-form";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — AfterHourClub" },
      { name: "description", content: "Book your AfterHourClub chair in under 60 seconds. Pick a service, pick a branch, pick a time." },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-gold">Booking</p>
        <h1 className="mt-2 font-display text-5xl">Book your chair.</h1>
        <p className="mt-3 text-muted-foreground">
          No account. No phone call. Just a service, a time, and a chair.
        </p>
      </div>
      <div className="mt-10">
        <BookingForm />
      </div>
    </div>
  );
}
