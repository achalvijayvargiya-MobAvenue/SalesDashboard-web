export type Country = "us" | "in";

export function currencyCode(country: Country): "USD" | "INR" {
  return country === "in" ? "INR" : "USD";
}

export function toDisplay(usd: number, country: Country, usdInr: number): number {
  return country === "in" ? usd * usdInr : usd;
}

export function toUsd(amount: number, country: Country, usdInr: number): number {
  return country === "in" ? amount / usdInr : amount;
}

export function roundTo(value: number, digits: number): number {
  const scale = 10 ** digits;
  return Math.round(value * scale) / scale;
}
