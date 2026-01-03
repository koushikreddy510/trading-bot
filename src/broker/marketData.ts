import axios from "axios";

const TP_SERIES =
  "https://piconnect.flattrade.in/PiConnectTP/TPSeries";

interface Candle {
  intc: string;
  inth: string;
  intl: string;
}

export const getTimePriceSeries = async (
  token: string,
  symbolToken: string,
  from: number,
  interval = "15"
): Promise<Candle[]> => {
  const jData = {
    uid: process.env.FLAT_USER_ID!,
    exch: "MCX",
    token: symbolToken,
    st: String(from),
    intrv: interval,
  };

  const res = await axios.post(
    TP_SERIES,
    `jData=${JSON.stringify(jData)}&jKey=${token}`
  );

  return res.data;
};
