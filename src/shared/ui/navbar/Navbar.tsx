import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { NavActions } from "./NavAction";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div
        className="
          pointer-events-auto relative mx-auto max-w-6xl h-16 px-5
          flex items-center justify-between rounded-full
          bg-zinc-900/40 backdrop-blur-2xl backdrop-saturate-150
          border border-white/15
          shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-1px_1px_rgba(255,255,255,0.05)]
          transition-all duration-300
        "
      >
        {/* لایه بازتاب نور شیشه (Specular Highlight) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.1] via-transparent to-transparent"
        />

        {/* Left: Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full border-2 border-amber-400/90 bg-amber-400/10 flex items-center justify-center shadow-[0_0_12px_rgba(251,191,36,0.25)]">
            <span className="text-amber-400 font-black text-lg leading-none">
              C
            </span>
          </div>
          <span className="text-xl font-bold tracking-wider text-amber-400">
            CryptoPulse
          </span>
        </Link>

        {/* Right: Links + Actions + Mobile Menu */}
        <div className="relative z-10 flex items-center gap-6">
          <NavLinks />
          <NavActions />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}