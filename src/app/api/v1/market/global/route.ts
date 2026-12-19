import { z } from "zod";

import { ApiResponse } from "@/shared/api/ApiResponse";

import type { GlobalMarketData } from "@/features/market/global-market/types/global-market.types";

const globalMarketSchema = z.object({
  data: z.object({
    active_cryptocurrencies: z.number(),

    total_market_cap: z.object({
      usd: z.number(),
    }),

    total_volume: z.object({
      usd: z.number(),
    }),

    market_cap_percentage: z.object({
      btc: z.number(),
    }),

    market_cap_change_percentage_24h_usd: z.number(),

    updated_at: z.number(),
  }),
});

export async function GET() {
  try {
    const response = await fetch("https://api.coingecko.com/api/v3/global", {
      next: {
        revalidate: 60,
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return ApiResponse.error(
        "Failed to fetch global market data",
        "EXTERNAL_API_ERROR",
        response.status,
      );
    }

    const json: unknown = await response.json();

    const result = globalMarketSchema.safeParse(json);

    if (!result.success) {
      return ApiResponse.error(
        "Invalid global market response",
        "INVALID_API_RESPONSE",
        502,
      );
    }

    const { data } = result.data;

    const formattedData: GlobalMarketData = {
      totalMarketCap: data.total_market_cap.usd,

      totalVolume: data.total_volume.usd,

      btcDominance: data.market_cap_percentage.btc,

      activeCoins: data.active_cryptocurrencies,

      marketCapChange24h: data.market_cap_change_percentage_24h_usd,

      updatedAt: data.updated_at * 1000,
    };

    return ApiResponse.success(formattedData);
  } catch {
    return ApiResponse.error(
      "Unable to load global market data",
      "GLOBAL_MARKET_ERROR",
      502,
    );
  }
}
