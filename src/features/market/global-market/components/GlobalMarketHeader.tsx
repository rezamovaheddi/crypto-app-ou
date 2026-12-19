import { useEffect, useState } from "react";

import type { GlobalMarketHeaderProps } from "../types/global-market.types";

function getUpdatedText(updatedAt: number, now: number) {
  const minutes = Math.max(0, Math.floor((now - updatedAt) / 60000));

  if (minutes < 1) return "Updated just now";

  if (minutes < 60) {
    return `Updated ${minutes}m ago`;
  }

  return `Updated ${Math.floor(minutes / 60)}h ago`;
}

export function GlobalMarketHeader({
  updatedAt,
  hasError,
}: GlobalMarketHeaderProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      setNow(Date.now());
    };

    const timeout = window.setTimeout(updateTime, 0);

    const interval = window.setInterval(updateTime, 30000);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="relative flex size-2">
            {updatedAt && !hasError && (
              <span
                className="
                  absolute inline-flex size-full
                  motion-safe:animate-ping
                  rounded-full bg-green-500
                  opacity-60
                "
              />
            )}

            <span
              className={`relative inline-flex size-2 rounded-full ${
                hasError
                  ? "bg-amber-500"
                  : updatedAt
                    ? "bg-green-500"
                    : "bg-slate-500"
              }`}
            />
          </span>

          <span
            className="
              font-mono text-xs font-medium
              uppercase tracking-[0.16em]
              text-[#8993A5]
            "
          >
            {hasError ? "Market Overview" : "Live Overview"}
          </span>
        </div>

        <h2
          className="
            font-orbitron
            text-2xl font-bold
            tracking-tight text-[#E8EAED]
            sm:text-3xl
            lg:text-4xl
          "
        >
          Global Market
        </h2>
      </div>

      <span
        className="
          hidden font-mono text-xs
          text-[#8993A5] sm:block
        "
      >
        {updatedAt
          ? getUpdatedText(updatedAt, now)
          : hasError
            ? "Unavailable"
            : "Updating..."}
      </span>
    </div>
  );
}
