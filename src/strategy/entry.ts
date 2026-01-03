import { placeOrder } from "../broker/api";
import { notifySlack } from "../infra/slack";

export const enterTrade = async (
  token: string,
  symbol: string,
  qty: number,
  side: "B" | "S"
) => {
  const req = {
    uid: process.env.FLAT_UID!,
    actid: process.env.FLAT_ACTID!,
    exch: "MCX",
    tsym: symbol,
    qty,
    prc: 0,
    prd: "M",
    trantype: side,
    prctyp: "MKT",
    ret: "DAY",
  };
  const res = await placeOrder(req, token);
  await notifySlack(`Order placed: ${symbol} ${side} qty=${qty} stat=${res.stat}`);
  return res;
};
