import tulind from "tulind";

export const getEMA = async (
  close: number[],
  period: number
): Promise<number[]> => {
  return new Promise((resolve, reject) => {
    tulind.indicators.ema.indicator(
      [close],
      [period],
      (err, res) => {
        if (err) return reject(err);
        resolve(res[0].reverse());
      }
    );
  });
};
