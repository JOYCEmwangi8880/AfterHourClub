import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Trash2, Search } from "lucide-react";
import { getBookings, cancelBooking, type Booking } from "@/lib/bookings";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — AfterHourClub" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => { setBookings(getBookings()); }, []);

  const filtered = bookings.filter((b) => {
    const q = query.toLowerCase();
    return !q ||
      b.fullName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.branchCity.toLowerCase().includes(q) ||
      b.serviceName.toLowerCase().includes(q);
  });

  const remove = (id: string) => {
    cancelBooking(id);
    setBookings(getBookings());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold">Admin</p>
          <h1 className="mt-2 font-display text-4xl">Bookings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Private dashboard — visible only to you. {bookings.length} total.</p>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, branch…"
            className="w-72 rounded-full border border-input bg-background py-2 pl-9 pr-4 text-sm focus:border-foreground focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-border p-16 text-center">
          <p className="font-display text-2xl">No bookings yet</p>
          <p className="mt-2 text-sm text-muted-foreground">New bookings will appear here in real time.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
          <table className="min-w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Branch</th>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Deposit</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium">{b.fullName}</p>
                    <p className="text-xs text-muted-foreground">Ref {b.id.slice(0, 8).toUpperCase()}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <p>{b.email}</p>
                    <p className="text-xs">{b.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{b.country}</td>
                  <td className="px-4 py-3">{b.serviceName}<p className="text-xs text-muted-foreground">${b.price}</p></td>
                  <td className="px-4 py-3">{b.branchCity}</td>
                  <td className="px-4 py-3">{format(new Date(b.date), "d MMM yyyy")} · {b.time}</td>
                  <td className="px-4 py-3">${b.deposit}<p className="text-xs text-muted-foreground">{b.depositMethod === "on-arrival" ? "On arrival" : "Link"}</p></td>
                  <td className="px-4 py-3">
                    <button onClick={() => remove(b.id)} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
