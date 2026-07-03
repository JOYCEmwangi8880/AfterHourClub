import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-noir">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold font-display text-lg text-ink">
              A
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-cream">
              AfterHour<span className="text-gold">Club</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-cream/70">
            A modern grooming house built for people who work late and live later. One club, ten cities, always after hours.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="#" aria-label="Instagram" className="text-cream/70 hover:text-gold"><Instagram className="h-5 w-5" /></a>
            <a href="#" aria-label="Facebook" className="text-cream/70 hover:text-gold"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="Youtube" className="text-cream/70 hover:text-gold"><Youtube className="h-5 w-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-gold">Visit</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/branches" className="hover:text-cream">Branches</Link></li>
            <li><Link to="/services" className="hover:text-cream">Services</Link></li>
            <li><Link to="/pricing" className="hover:text-cream">Pricing</Link></li>
            <li><Link to="/book" className="hover:text-cream">Book an appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-gold">The Club</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/about" className="hover:text-cream">Our story</Link></li>
            <li><a href="#" className="hover:text-cream">Careers</a></li>
            <li><a href="#" className="hover:text-cream">Gift cards</a></li>
            <li><a href="#" className="hover:text-cream">Press</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-cream/50 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} AfterHourClub. Crafted in ten cities.</p>
          <p>No booking fees · Optional deposit · Deposits are refunded if we cancel.</p>
        </div>
      </div>
    </footer>
  );
}
