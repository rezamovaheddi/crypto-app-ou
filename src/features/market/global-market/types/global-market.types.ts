import type { LucideIcon } from "lucide-react";

export interface GlobalMarketData {
  totalMarketCap: number;
  totalVolume: number;
  btcDominance: number;
  activeCoins: number;
  marketCapChange24h: number;
  updatedAt: number;
}

export type GlobalMarketMetric =
  "totalMarketCap" | "totalVolume" | "btcDominance" | "activeCoins";

export interface GlobalMarketCardConfig {
  id: GlobalMarketMetric;
  title: string;
  icon: LucideIcon;
  color: string;
  background: string;
  iconClassName: string;
}

export interface GlobalMarketCardProps {
  config: GlobalMarketCardConfig;
  value: number;
  change?: number;
}

export interface GlobalMarketHeaderProps {
  updatedAt?: number;
  hasError?: boolean;
}

export interface GlobalMarketSectionProps {
  className?: string;
}
