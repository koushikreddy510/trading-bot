import tulind from "tulind";

export const getAroon = async (
  high: number[],
  low: number[],
  period = 14
): Promise<{ up: number[]; down: number[] }> => {
  return new Promise((resolve, reject) => {
    tulind.indicators.aroon.indicator(
      [high, low],
      [period],
      (err, res) => {
        if (err) return reject(err);
        resolve({
          down: res[0].reverse(),
          up: res[1].reverse(),
        });
      }
    );
  });
};
