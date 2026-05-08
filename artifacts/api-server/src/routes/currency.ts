import { Router, type IRouter } from "express";

const router: IRouter = Router();

let cachedRates: { rates: Record<string, number>; timestamp: number } | null = null;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

async function fetchLiveRates(): Promise<Record<string, number>> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error("Rate fetch failed");
    const data = await res.json() as { rates: Record<string, number> };
    return data.rates;
  } catch {
    return {
      INR: 83.42,
      CNY: 7.25,
      AED: 3.67,
      USD: 1,
      EUR: 0.92,
      GBP: 0.79,
    };
  }
}

router.get("/currency/rates", async (_req, res): Promise<void> => {
  const now = Date.now();
  if (cachedRates && now - cachedRates.timestamp < CACHE_TTL_MS) {
    res.json({ base: "USD", timestamp: Math.floor(cachedRates.timestamp / 1000), rates: cachedRates.rates });
    return;
  }
  const allRates = await fetchLiveRates();
  const rates = {
    INR: allRates.INR ?? 83.42,
    CNY: allRates.CNY ?? 7.25,
    AED: allRates.AED ?? 3.67,
    USD: 1,
    EUR: allRates.EUR ?? 0.92,
    GBP: allRates.GBP ?? 0.79,
  };
  cachedRates = { rates, timestamp: now };
  res.json({ base: "USD", timestamp: Math.floor(now / 1000), rates });
});

export default router;
