import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  format,
  addDays,
  isSameDay,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  isSameMonth,
  isBefore,
  startOfToday,
} from "date-fns";
import { Calendar as CalendarIcon, Clock, MapPin, Check, CreditCard, Info, Home, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { BRANCHES, COUNTRIES, SERVICES, CATEGORIES, type Service } from "@/lib/data";
import { generateSlots, saveBooking, type Booking } from "@/lib/bookings";
import { cn } from "@/lib/utils";

type Props = {
  service?: Service;
  compact?: boolean;
};

export function BookingForm({ service: initialService, compact }: Props) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string>(initialService?.category ?? CATEGORIES[0]);
  const [serviceId, setServiceId] = useState(initialService?.id ?? SERVICES[0].id);
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const [atHome, setAtHome] = useState(false);
  const [homeAddress, setHomeAddress] = useState("");
  const [date, setDate] = useState<Date>(addDays(new Date(), 1));
  const [month, setMonth] = useState<Date>(startOfMonth(new Date()));
  const [time, setTime] = useState<string>("");
  const [country, setCountry] = useState<string>(BRANCHES[0].country);
  const [customCountry, setCustomCountry] = useState("");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", notes: "" });
  const [depositMethod, setDepositMethod] = useState<"on-arrival" | "link-later">("link-later");

  const service = useMemo(() => SERVICES.find((s) => s.id === serviceId)!, [serviceId]);
  const branch = useMemo(() => BRANCHES.find((b) => b.id === branchId)!, [branchId]);
  const servicesInCat = useMemo(() => SERVICES.filter((s) => s.category === category), [category]);

  const dateISO = format(date, "yyyy-MM-dd");
  const slots = useMemo(() => generateSlots(dateISO), [dateISO]);

  // Build a real month calendar grid
  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
    const days: Date[] = [];
    let d = start;
    while (d <= end) {
      days.push(d);
      d = addDays(d, 1);
    }
    return days;
  }, [month]);

  const today = startOfToday();
  const selectedCountry = country === "__other__" ? customCountry.trim() : country;
  const canHomeService = service.homeService;

  function pickCategory(c: string) {
    setCategory(c);
    const first = SERVICES.find((s) => s.category === c);
    if (first) setServiceId(first.id);
    if (c !== "Home Services") setAtHome(false);
  }

  function submit() {
    if (!time) return toast.error("Pick a time slot to continue");
    if (!form.fullName || !form.email || !form.phone) return toast.error("Please share your name, email and phone");
    if (country === "__other__" && !customCountry.trim()) return toast.error("Tell us the country you're coming from");
    if (atHome && !homeAddress.trim()) return toast.error("Add the address for your at-home visit");

    const booking: Booking = {
      id: crypto.randomUUID(),
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      deposit: service.deposit,
      branchId: branch.id,
      branchCity: atHome ? `At home · ${homeAddress}` : branch.city,
      country: selectedCountry || country,
      date: dateISO,
      time,
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      notes: form.notes + (atHome ? `\n[Home service address: ${homeAddress}]` : ""),
      depositMethod,
      createdAt: new Date().toISOString(),
    };
    saveBooking(booking);
    navigate({ to: "/confirmation", search: { id: booking.id } });
  }

  return (
    <div className={cn("rounded-2xl border border-border bg-card shadow-sm", compact ? "p-5" : "p-6 md:p-8")}>
      {/* Stepper */}
      <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {["Service", "Time", "Details"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={cn(
              "grid h-6 w-6 place-items-center rounded-full border",
              step > i ? "bg-noir border-transparent" : step === i + 1 ? "border-foreground text-foreground" : "border-border"
            )}>{step > i ? <Check className="h-3 w-3" /> : i + 1}</span>
            <span className={cn(step === i + 1 && "text-foreground")}>{label}</span>
            {i < 2 && <span className="mx-2 h-px w-8 bg-border" />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => pickCategory(c)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition",
                    category === c ? "border-transparent bg-noir" : "border-border hover:border-foreground/40"
                  )}
                >{c}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Service</label>
            <div className="grid gap-3 sm:grid-cols-2">
              {servicesInCat.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setServiceId(s.id)}
                  className={cn(
                    "flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition",
                    serviceId === s.id ? "border-foreground bg-secondary" : "border-border hover:border-foreground/40"
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.duration >= 60 ? `${(s.duration / 60).toFixed(s.duration % 60 ? 1 : 0)} h` : `${s.duration} min`}
                      {s.homeService && " · Home-service available"}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-lg">${s.price}</p>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Deposit ${s.deposit}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {canHomeService && (
            <div className="rounded-xl border border-dashed border-gold bg-gold-soft/30 p-4">
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" checked={atHome} onChange={(e) => setAtHome(e.target.checked)} className="mt-1" />
                <span>
                  <span className="flex items-center gap-2 font-medium"><Home className="h-4 w-4" /> Book this as a home service</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">Our specialist travels to you. +$30 travel added at checkout.</span>
                </span>
              </label>
              {atHome && (
                <input
                  value={homeAddress}
                  onChange={(e) => setHomeAddress(e.target.value)}
                  placeholder="Street, apartment, city"
                  className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
                />
              )}
            </div>
          )}

          {!atHome && (
            <div>
              <label className="mb-2 block text-sm font-medium">Branch</label>
              <select
                value={branchId}
                onChange={(e) => { setBranchId(e.target.value); const b = BRANCHES.find(x => x.id === e.target.value)!; setCountry(b.country); }}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>{b.city}, {b.country}</option>
                ))}
              </select>
            </div>
          )}

          <div className="flex justify-end">
            <button onClick={() => setStep(2)} className="rounded-full bg-noir px-6 py-2.5 text-sm font-medium hover:opacity-90">
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium"><CalendarIcon className="h-4 w-4" /> Choose a date</label>
              <div className="flex items-center gap-2">
                <button onClick={() => setMonth(subMonths(month, 1))} className="grid h-8 w-8 place-items-center rounded-full border border-border hover:border-foreground"><ChevronLeft className="h-4 w-4" /></button>
                <span className="min-w-[9rem] text-center font-display text-lg">{format(month, "MMMM yyyy")}</span>
                <button onClick={() => setMonth(addMonths(month, 1))} className="grid h-8 w-8 place-items-center rounded-full border border-border hover:border-foreground"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => <div key={d} className="py-1">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((d) => {
                const iso = format(d, "yyyy-MM-dd");
                const inMonth = isSameMonth(d, month);
                const past = isBefore(d, today);
                const active = isSameDay(d, date);
                const daySlots = past || !inMonth ? [] : generateSlots(iso);
                const count = daySlots.length;
                return (
                  <button
                    key={iso}
                    disabled={past || !inMonth || count === 0}
                    onClick={() => { setDate(d); setTime(""); }}
                    className={cn(
                      "aspect-square rounded-lg border p-1 text-left text-xs transition",
                      active ? "border-foreground bg-noir" :
                        (past || !inMonth || count === 0) ? "border-transparent text-muted-foreground/50" :
                          "border-border hover:border-foreground/50"
                    )}
                  >
                    <div className="font-display text-sm leading-none">{format(d, "d")}</div>
                    {inMonth && !past && count > 0 && (
                      <div className={cn("mt-1 text-[9px] uppercase tracking-wider", active ? "text-gold" : "text-gold")}>
                        {count} slots
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Clock className="h-4 w-4" /> Available times · {format(date, "EEEE d MMM")}
            </label>
            {slots.length === 0 ? (
              <p className="text-sm text-muted-foreground">Fully booked — try another day.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {slots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-sm transition",
                      time === t ? "border-foreground bg-noir" : "border-border hover:border-foreground/40"
                    )}
                  >{t}</button>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:text-foreground">← Back</button>
            <button onClick={() => setStep(3)} disabled={!time} className="rounded-full bg-noir px-6 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-40">
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} placeholder="Alex Morgan" />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@email.com" />
            <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+1 555 000 0000" />
            <div>
              <label className="mb-1.5 block text-sm font-medium">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
              >
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                <option value="__other__">Other — enter your country</option>
              </select>
              {country === "__other__" && (
                <>
                  <input
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    placeholder="Type your country"
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                  <p className="mt-2 rounded-lg bg-gold-soft/60 px-3 py-2 text-xs text-ink">
                    No branch in your country yet — we'll still confirm your booking and reach out to arrange a visiting stylist or partner salon.
                  </p>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">Anything we should know? <span className="text-muted-foreground">(optional)</span></label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              placeholder="Allergies, preferred stylist, product preferences…"
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-border bg-secondary/50 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium"><CreditCard className="h-4 w-4" /> Deposit — ${service.deposit} USD</div>
            <p className="mb-3 text-xs text-muted-foreground">
              No booking fee. A small deposit secures your chair — it's applied to your final bill. Payments open soon (PayPal, Stripe, Apple Pay).
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className={cn("cursor-pointer rounded-lg border p-3 text-sm", depositMethod === "link-later" ? "border-foreground bg-background" : "border-border")}>
                <input type="radio" name="dep" className="mr-2" checked={depositMethod === "link-later"} onChange={() => setDepositMethod("link-later")} />
                Email me a secure deposit link
              </label>
              <label className={cn("cursor-pointer rounded-lg border p-3 text-sm", depositMethod === "on-arrival" ? "border-foreground bg-background" : "border-border")}>
                <input type="radio" name="dep" className="mr-2" checked={depositMethod === "on-arrival"} onChange={() => setDepositMethod("on-arrival")} />
                Pay deposit on arrival
              </label>
            </div>
          </div>

          <div className="rounded-xl bg-noir p-4">
            <p className="text-xs uppercase tracking-widest text-gold">Booking summary</p>
            <div className="mt-2 grid gap-1 text-sm">
              <p><span className="opacity-70">Service:</span> {service.name} · {service.duration} min</p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                {atHome ? `At home · ${homeAddress || "address pending"}` : `${branch.city} · ${branch.address}`}
              </p>
              <p><span className="opacity-70">When:</span> {format(date, "EEEE, d MMM yyyy")} at {time || "—"}</p>
              <p><span className="opacity-70">Total:</span> ${service.price}{atHome ? " + $30 travel" : ""} USD (deposit ${service.deposit})</p>
            </div>
          </div>

          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            You'll get a booking confirmation with a reference code you can use to reschedule or cancel — no account needed.
          </p>

          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="text-sm text-muted-foreground hover:text-foreground">← Back</button>
            <button onClick={submit} className="rounded-full bg-gold px-6 py-3 text-sm font-semibold hover:opacity-90">
              Confirm booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
      />
    </div>
  );
}
