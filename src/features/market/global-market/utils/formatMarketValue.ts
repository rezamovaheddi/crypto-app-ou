import type { GlobalMarketMetric } from "../types/global-market.types";

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumSignificantDigits: 3,
});

const numberFormatter = new Intl.NumberFormat("en-US");

export function formatMarketValue(
  value: number,
  metric: GlobalMarketMetric,
): string {
  switch (metric) {
    case "totalMarketCap":
    case "totalVolume":
      return compactCurrency.format(value);

    case "btcDominance":
      return `${value.toFixed(1)}%`;

    case "activeCoins":
      return `${numberFormatter.format(value)}+`;
  }
}
