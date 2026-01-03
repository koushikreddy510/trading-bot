import cron from "node-cron";

export const scheduleEvery = (expr: string, fn: () => any) =>
  cron.schedule(expr, fn);
