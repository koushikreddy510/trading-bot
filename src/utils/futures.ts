const MONTHS = [
  "JAN","FEB","MAR","APR","MAY","JUN",
  "JUL","AUG","SEP","OCT","NOV","DEC"
];

export const filterFutures = (list: any[]) =>
  list.filter((s) => s.instname === "FUTCOM");

export const getNextXFut = (
  data: any[],
  symbol: string,
  x: number
) => {
  const month = new Date().getMonth();
  const regex = new RegExp(
    `^${symbol}[0-9]{2}${MONTHS[(month + x) % 12]}[0-9]{2}`
  );
  return data.filter((d) => regex.test(d.tsym));
};
