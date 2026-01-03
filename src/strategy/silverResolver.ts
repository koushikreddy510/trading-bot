import { searchScrip } from "../broker/search";
import { filterFutures, getNextXFut } from "../utils/futures";

export const resolveSilverFuture = async (
  token: string,
  base: "SILVER" | "SILVERMIC"
): Promise<string> => {
  const results = await searchScrip(token, base);
  const futs = filterFutures(results);

  let x = 0;
  let match = getNextXFut(futs, base, x);

  while (match.length === 0) {
    x += 1;
    match = getNextXFut(futs, base, x);
  }

  return match[0].tsym;
};
