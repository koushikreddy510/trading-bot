import "dotenv/config";
import { scheduleEvery } from "./infra/scheduler";
import { getToken } from "./broker/auth";
import { getTimePriceSeries } from "./broker/marketData";
import { evaluateSilver } from "./strategy/silverStrategy";
import { resolveSilverFuture } from "./strategy/silverResolver";
import { placeMarketOrder } from "./broker/orders";

const FOUR_DAYS_AGO = () =>
  Math.floor(
    (Date.now() - 4 * 24 * 60 * 60 * 1000) / 1000
  );

const runCycle = async () => {
 const brokerPositions = await getPositions(token);
const stored = await getStoredPosition();

// ── CASE 1: Redis thinks open, broker doesn't → exit happened
if (stored) {
  const exists = brokerPositions.find(
    (p) => p.tsym === stored.tsym
  );

  if (!exists) {
    console.log("🔔 Position closed (SL / exit)");
    await clearStoredPosition();
    return;
  }
}

// ── CASE 2: New entry signal and no open position
if (!stored && signal !== "NONE") {
  const side = signal === "BUY" ? "LONG" : "SHORT";
  const tsym = await resolveSilverFuture(
    token,
    "SILVERMIC"
  );

  if (process.env.DRY_RUN === "true") {
    console.log("🧪 DRY RUN – entry detected");
    return;
  }

  await placeMarketOrder(
    token,
    tsym,
    signal === "BUY" ? "BUY" : "SELL"
  );

  const entry = close[0];
  const sl = initialSL(entry, side);

  await placeSLOrder(
    token,
    tsym,
    2,
    side,
    sl
  );

  await setStoredPosition({
    tsym,
    side,
    qty: 2,
    entry,
    sl,
    trailStep: 10,
  });

  console.log("🛡 SL placed & state stored");
};

scheduleEvery("*/15 * * * *", runCycle);
