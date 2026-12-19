import { GLOBAL_MARKET_CARDS } from "../config/global-market.config";

export function GlobalMarketSkeleton() {
  return (
    <>
      {GLOBAL_MARKET_CARDS.map((card) => (
        <div
          key={card.id}
          aria-hidden="true"
          className="
            flex min-h-[140px]
            flex-col items-center
            rounded-2xl border
            border-[#272D39]
            bg-[#171A21]
            px-4 py-5
            motion-safe:animate-pulse
          "
        >
          <div className="h-3 w-24 rounded bg-white/10" />

          <div className="mt-4 h-9 w-32 rounded-lg bg-white/10" />

          {card.id === "totalMarketCap" && (
            <div className="mt-3 h-4 w-16 rounded-full bg-white/10" />
          )}
        </div>
      ))}
    </>
  );
}
