import { create } from "zustand";

import { marketApi } from "../api/market.api";

import type { GlobalMarketData } from "../global-market/types/global-market.types";

interface GlobalMarketState {
  data: GlobalMarketData | null;
  isLoading: boolean;
  error: string | null;
  fetchGlobalMarket: () => Promise<void>;
}

export const useGlobalMarketStore = create<GlobalMarketState>((set, get) => ({
  data: null,

  isLoading: false,

  error: null,

  fetchGlobalMarket: async () => {
    if (get().isLoading) return;

    set({
      isLoading: true,
      error: null,
    });

    try {
      const data = await marketApi.getGlobalMarket();

      set({
        data,
        isLoading: false,
        error: null,
      });
    } catch {
      set({
        isLoading: false,
        error: "Failed to load global market data.",
      });
    }
  },
}));
