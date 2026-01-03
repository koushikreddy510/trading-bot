import axios from "axios";

const PLACE_ORDER =
  "https://piconnect.flattrade.in/PiConnectTP/PlaceOrder";
const MODIFY_ORDER =
  "https://piconnect.flattrade.in/PiConnectTP/ModifyOrder";

export const placeSLOrder = async (
  token: string,
  tsym: string,
  qty: number,
  side: "LONG" | "SHORT",
  sl: number
) => {
  const jData = {
    uid: process.env.FLAT_USER_ID!,
    actid: process.env.FLAT_ACTID!,
    exch: "MCX",
    tsym,
    qty: String(qty),
    prc: side === "LONG" ? sl - 1 : sl + 1,
    trgprc: sl,
    prd: "M",
    trantype: side === "LONG" ? "S" : "B",
    prctyp: "SL-LMT",
    ret: "DAY",
  };

  return axios.post(
    PLACE_ORDER,
    `jData=${JSON.stringify(jData)}&jKey=${token}`
  );
};
