import tulind from "tulind";

export const getRSI = async (
  close: number[],
  period = 14
): Promise<number[]> => {
  return new Promise((resolve, reject) => {
    tulind.indicators.rsi.indicator(
      [close],
      [period],
      (err, res) => {
        if (err) return reject(err);
        resolve(res[0].reverse());
      }
    );
  });
};
