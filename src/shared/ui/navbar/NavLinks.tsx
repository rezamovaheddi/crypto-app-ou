"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/shared/config/navbar.config";
import { cn } from "@/shared/lib/utils";

export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("hidden md:flex items-center gap-1.5", className)}>
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm transition-all duration-200",
              isActive
                ? "font-semibold text-white bg-white/12 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                : "font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06]"
            )}
          >
            {link.title}
          </Link>
        );
      })}
    </nav>
  );
}