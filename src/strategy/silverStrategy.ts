import { getRSI } from "../indicators/rsi";
import { getEMA } from "../indicators/ema";
import { getAroon } from "../indicators/aroon";

interface CandleSeries {
  close: number[];
  high: number[];
  low: number[];
}

export type Signal = "BUY" | "SELL" | "NONE";

export const evaluateSilver = async (
  candles: CandleSeries
): Promise<Signal> => {
  const rsi = await getRSI(candles.close, 14);
  const ema25 = await getEMA(candles.close, 25);
  const aroon = await getAroon(
    candles.high,
    candles.low,
    14
  );

  const lastClose = candles.close[0];

  if (
    lastClose >= ema25[0] &&
    rsi[0] >= 60 &&
    aroon.up[0] >= 90
  ) {
    return "BUY";
  }

  if (
    lastClose <= ema25[0] &&
    rsi[0] <= 40 &&
    aroon.down[0] === 100
  ) {
    return "SELL";
  }

  return "NONE";
};
