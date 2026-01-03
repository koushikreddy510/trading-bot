import redis from "../infra/redis";

export const acquireLock = async (key: string, ttl = 60) =>
  (await redis.set(key, "1", { NX: true, EX: ttl })) === "OK";

export const releaseLock = async (key: string) =>
  redis.del(key);
