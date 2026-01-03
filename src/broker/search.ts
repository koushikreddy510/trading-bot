import axios from "axios";

const SEARCH_SCRIP =
  "https://piconnect.flattrade.in/PiConnectTP/SearchScrip";

export interface Scrip {
  tsym: string;
  token: string;
  instname: string;
}

export const searchScrip = async (
  token: string,
  text: string
): Promise<Scrip[]> => {
  const jData = {
    uid: process.env.FLAT_USER_ID!,
    exch: "MCX",
    stext: text,
  };

  const res = await axios.post(
    SEARCH_SCRIP,
    `jData=${JSON.stringify(jData)}&jKey=${token}`
  );

  return res.data?.values ?? [];
};
