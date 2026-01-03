import redis from "../infra/redis";
import { Position } from "../broker/types";

const KEY = "positions";

export const setPositions = async (positions: Position[]) =>
  redis.set(KEY, JSON.stringify(positions));

export const getStoredPositions = async (): Promise<Position[] | null> => {
  const data = await redis.get(KEY);
  return data ? JSON.parse(data) : null;
};
