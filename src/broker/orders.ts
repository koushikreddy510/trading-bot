import axios from "axios";

const PLACE_ORDER =
  "https://piconnect.flattrade.in/PiConnectTP/PlaceOrder";

export type Side = "BUY" | "SELL";

export const placeMarketOrder = async (
  token: string,
  tradingSymbol: string,
  side: Side,
  qty = "2"
) => {
  const jData = {
    uid: process.env.FLAT_USER_ID!,
    actid: process.env.FLAT_ACTID!,
    exch: "MCX",
    tsym: tradingSymbol,
    qty,
    prc: "0",
    prd: "M",
    trantype: side === "BUY" ? "B" : "S",
    prctyp: "MKT",
    ret: "DAY",
  };

  return axios.post(
    PLACE_ORDER,
    `jData=${JSON.stringify(jData)}&jKey=${token}`
  );
};
