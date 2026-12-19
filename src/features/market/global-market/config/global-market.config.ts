import { Globe, TrendingUp, Bitcoin, Coins } from "lucide-react";

import type { GlobalMarketCardConfig } from "../types/global-market.types";

export const GLOBAL_MARKET_CARDS: GlobalMarketCardConfig[] = [
  {
    id: "totalMarketCap",
    title: "Total Market Cap",
    icon: Globe,
    color: "#FFCC00",
    background: "#171A21",
    iconClassName: "-bottom-4 -right-3",
  },
  {
    id: "totalVolume",
    title: "24H Volume",
    icon: TrendingUp,
    color: "#16C764",
    background: "#171A21",
    iconClassName: "top-4 -right-2",
  },
  {
    id: "btcDominance",
    title: "BTC Dominance",
    icon: Bitcoin,
    color: "#FF9500",
    background: "#252221",
    iconClassName: "top-3 -right-1 rotate-12",
  },
  {
    id: "activeCoins",
    title: "Active Coins",
    icon: Coins,
    color: "#7C3AED",
    background: "#171A21",
    iconClassName: "top-3 -right-3 -rotate-12",
  },
];
