import { ArrowDown, ArrowUp } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import { formatMarketValue } from "../utils/formatMarketValue";

import type { GlobalMarketCardProps } from "../types/global-market.types";

export function GlobalMarketCard({
  config,
  value,
  change,
}: GlobalMarketCardProps) {
  const { id, title, icon: Icon, color, background, iconClassName } = config;

  const isPositive = (change ?? 0) >= 0;

  return (
    <article
      className="
        group relative isolate
        flex min-h-[140px] flex-col
        items-center overflow-hidden
        rounded-2xl border border-[#272D39]
        px-4 py-5
        shadow-[0_4px_6px_rgba(0,0,0,0.5)]
        transition-all duration-300
        motion-safe:hover:-translate-y-1
        hover:border-white/20
      "
      style={{
        backgroundColor: background,
      }}
    >
      {/* Top gradient border */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 top-0
          h-px opacity-70
        "
        style={{
          background: `linear-gradient(
            90deg,
            transparent,
            ${color},
            transparent
          )`,
        }}
      />

      {/* Background icon */}

      <Icon
        aria-hidden="true"
        strokeWidth={1.6}
        className={cn(
          "pointer-events-none absolute -z-10",
          "size-28 opacity-[0.055]",
          "transition-all duration-500",
          "group-hover:opacity-[0.12]",
          "motion-safe:group-hover:scale-110",
          iconClassName,
        )}
        style={{
          color,
        }}
      />

      {/* Hover glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-10 -bottom-16 -z-10
          size-40 rounded-full
          opacity-0 blur-3xl
          transition-opacity duration-500
          group-hover:opacity-10
        "
        style={{
          backgroundColor: color,
        }}
      />

      {/* Title */}

      <h3
        className="
          font-mono text-[10px]
          font-semibold uppercase
          tracking-[0.14em]
          text-[#8993A5]
        "
      >
        {title}
      </h3>

      {/* Value */}

      <p
        className="
          mt-3 whitespace-nowrap
          font-mono text-3xl
          leading-none font-semibold
          tracking-tight tabular-nums
          xl:text-[38px]
        "
        style={{
          color,
        }}
      >
        {formatMarketValue(value, id)}
      </p>

      {/* 24H Change */}

      {change !== undefined && (
        <div className="mt-3 flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-0.5",
              "rounded-full px-2 py-0.5",
              "font-mono text-[10px] font-semibold",
              isPositive
                ? "bg-green-500/10 text-[#16C764]"
                : "bg-red-500/10 text-red-500",
            )}
          >
            {isPositive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
            {Math.abs(change).toFixed(2)}%
          </span>

          <span className="font-mono text-[10px] text-[#8993A5]">24h</span>
        </div>
      )}
    </article>
  );
}
