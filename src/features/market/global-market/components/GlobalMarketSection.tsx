"use client";

import { useEffect } from "react";

import { AlertCircle, RotateCcw } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import { useGlobalMarketStore } from "../../hooks/useGlobalMarket";

import { GLOBAL_MARKET_CARDS } from "../config/global-market.config";

import { GlobalMarketHeader } from "./GlobalMarketHeader";
import { GlobalMarketCard } from "./GlobalMarketCard";
import { GlobalMarketSkeleton } from "./GlobalMarketSkeleton";

import type { GlobalMarketSectionProps } from "../types/global-market.types";

export function GlobalMarketSection({ className }: GlobalMarketSectionProps) {
  const { data, isLoading, error, fetchGlobalMarket } = useGlobalMarketStore();

  useEffect(() => {
    void fetchGlobalMarket();

    const interval = window.setInterval(() => {
      if (!document.hidden) {
        void fetchGlobalMarket();
      }
    }, 60000);

    return () => window.clearInterval(interval);
  }, [fetchGlobalMarket]);

  return (
    <section
      className={cn(
        "relative isolate w-full overflow-hidden",
        "bg-[#0C0F15] py-12 lg:py-16",
        className,
      )}
    >
      {/* Background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at 38% 65%,
              rgba(150, 43, 35, 0.24),
              transparent 40%
            ),
            radial-gradient(
              ellipse at 78% 0%,
              rgba(32, 83, 155, 0.28),
              transparent 36%
            ),
            radial-gradient(
              ellipse at 5% 100%,
              rgba(75, 35, 145, 0.12),
              transparent 34%
            ),
            radial-gradient(
              ellipse at 25% 0%,
              rgba(157, 105, 16, 0.12),
              transparent 30%
            )
          `,
        }}
      />

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
        {/* Header */}

        <GlobalMarketHeader
          updatedAt={data?.updatedAt}
          hasError={Boolean(error)}
        />

        {/* Cards */}

        <div
          aria-busy={isLoading}
          className="
            grid grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {!data && !error && <GlobalMarketSkeleton />}

          {data &&
            GLOBAL_MARKET_CARDS.map((card) => (
              <GlobalMarketCard
                key={card.id}
                config={card}
                value={data[card.id]}
                change={
                  card.id === "totalMarketCap"
                    ? data.marketCapChange24h
                    : undefined
                }
              />
            ))}
        </div>

        {/* Error state */}

        {error && (
          <div
            role="alert"
            className="
              mt-5 flex flex-wrap
              items-center justify-between gap-4
              rounded-xl border border-red-500/20
              bg-red-500/5 p-4
            "
          >
            <div className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={18} />

              <span>
                {data ? "Unable to refresh. Showing previous data." : error}
              </span>
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => void fetchGlobalMarket()}
              className="
                flex cursor-pointer
                items-center gap-2
                rounded-lg bg-white/5
                px-4 py-2 text-sm text-white
                transition-colors
                hover:bg-white/10
                disabled:opacity-50
              "
            >
              <RotateCcw
                size={15}
                className={cn(isLoading && "animate-spin")}
              />
              Retry
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
