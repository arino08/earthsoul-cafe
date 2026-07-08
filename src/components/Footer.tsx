import { business } from "@/data/business";
import { InstagramIcon } from "./icons";

export default function Footer() {
  const waMessage = encodeURIComponent("Hi Ariz! I saw the Earth Soul Cafe website and I want to make a website like this for my business.");
  const waLink = `https://wa.me/919137871445?text=${waMessage}`;

  return (
    <footer className="bg-[var(--ink)] px-5 pb-8 pt-16 text-white/60 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-white/5 p-8 text-center sm:flex-row sm:text-left lg:p-12">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-white">Wanna make this website yours?</h3>
            <p className="mt-2 text-sm text-white/70">Get a premium, high-performing website designed for your own cafe or business.</p>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 shadow-lg shadow-[#25D366]/20"
          >
            Contact Ariz on WhatsApp
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 pb-12 sm:flex-row">
          <div className="text-center sm:text-left">
            <h2 className="font-serif text-2xl font-semibold text-white">{business.name}</h2>
            <p className="mt-2 text-sm">{business.tagline}</p>
          </div>
          <div className="flex items-center gap-6">
            <a href={`https://instagram.com/${business.instagram}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              <span className="sr-only">Instagram</span>
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
