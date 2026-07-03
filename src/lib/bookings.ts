export type Booking = {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  deposit: number;
  branchId: string;
  branchCity: string;
  country: string;
  date: string; // ISO yyyy-mm-dd
  time: string; // HH:mm
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
  depositMethod: "on-arrival" | "link-later";
  createdAt: string;
};

const KEY = "ahc_bookings_v1";

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(b: Booking) {
  if (typeof window === "undefined") return;
  const all = getBookings();
  all.unshift(b);
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function updateBooking(id: string, patch: Partial<Booking>) {
  if (typeof window === "undefined") return;
  const all = getBookings().map((b) => (b.id === id ? { ...b, ...patch } : b));
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function cancelBooking(id: string) {
  if (typeof window === "undefined") return;
  const all = getBookings().filter((b) => b.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function generateSlots(dateISO: string): string[] {
  // Deterministic pseudo-availability so slots feel real per day
  const base = ["10:00", "10:45", "11:30", "13:00", "13:45", "14:30", "15:15", "16:00", "17:00", "18:00", "19:00", "20:00"];
  const seed = dateISO.split("-").reduce((a, b) => a + Number(b), 0);
  return base.filter((_, i) => (i + seed) % 5 !== 0);
}
