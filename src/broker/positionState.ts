import redis from "../infra/redis";

export interface StoredPosition {
  tsym: string;
  side: "LONG" | "SHORT";
  qty: number;
  entry: number;
  sl: number;
  trailStep: number;
}

const KEY = "strategy:silver:position";

export const getStoredPosition =
  async (): Promise<StoredPosition | null> => {
    const raw = await redis.get(KEY);
    return raw ? JSON.parse(raw) : null;
  };

export const setStoredPosition =
  async (pos: StoredPosition) => {
    await redis.set(KEY, JSON.stringify(pos));
  };

export const clearStoredPosition = async () => {
  await redis.del(KEY);
};
