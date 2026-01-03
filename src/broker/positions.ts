import axios from "axios";

const POSITION_BOOK =
  "https://piconnect.flattrade.in/PiConnectTP/PositionBook";

export interface Position {
  tsym: string;
  netqty: string;
  dayavgprc: string;
}

export const getPositions = async (
  token: string
): Promise<Position[]> => {
  const jData = {
    uid: process.env.FLAT_USER_ID!,
    actid: process.env.FLAT_ACTID!,
  };

  const res = await axios.post(
    POSITION_BOOK,
    `jData=${JSON.stringify(jData)}&jKey=${token}`
  );

  if (res.data?.stat === "Not_Ok") return [];
  return res.data;
};
