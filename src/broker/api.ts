import axios from "axios";
import {
  PlaceOrderRequest,
  PlaceOrderResponse,
  ModifyOrderRequest,
  ModifyOrderResponse,
  CancelOrderRequest,
  CancelOrderResponse,
  PositionBookResponse,
  OrderBookResponse,
} from "./types";

const ENDPOINTS = {
  PLACE_ORDER: "https://piconnect.flattrade.in/PiConnectTP/PlaceOrder",
  MODIFY_ORDER: "https://piconnect.flattrade.in/PiConnectTP/ModifyOrder",
  CANCEL_ORDER: "https://piconnect.flattrade.in/PiConnectTP/CancelOrder",
  POSITIONS_BOOK: "https://piconnect.flattrade.in/PiConnectTP/PositionBook",
  ORDER_BOOK: "https://piconnect.flattrade.in/PiConnectTP/OrderBook",
};

export const placeOrder = async (
  req: PlaceOrderRequest,
  token: string
): Promise<PlaceOrderResponse> => {
  const res = await axios.post(
    ENDPOINTS.PLACE_ORDER,
    `jData=${JSON.stringify(req)}&jKey=${token}`
  );
  return res.data;
};

export const modifyOrder = async (
  req: ModifyOrderRequest,
  token: string
): Promise<ModifyOrderResponse> => {
  const res = await axios.post(
    ENDPOINTS.MODIFY_ORDER,
    `jData=${JSON.stringify(req)}&jKey=${token}`
  );
  return res.data;
};

export const cancelOrder = async (
  req: CancelOrderRequest,
  token: string
): Promise<CancelOrderResponse> => {
  const res = await axios.post(
    ENDPOINTS.CANCEL_ORDER,
    `jData=${JSON.stringify(req)}&jKey=${token}`
  );
  return res.data;
};

/**
 * Source of truth for:
 * - SL hits
 * - Manual exits
 * - Partial fills
 */
export const getPositions = async (
  token: string
): Promise<PositionBookResponse> => {
  const payload = {
    uid: process.env.FLAT_UID!,
    actid: process.env.FLAT_ACTID!,
  };

  const res = await axios.post(
    ENDPOINTS.POSITIONS_BOOK,
    `jData=${JSON.stringify(payload)}&jKey=${token}`
  );
  return res.data;
};

export const getOrderBook = async (
  token: string
): Promise<OrderBookResponse> => {
  const payload = { uid: process.env.FLAT_UID! };

  const res = await axios.post(
    ENDPOINTS.ORDER_BOOK,
    `jData=${JSON.stringify(payload)}&jKey=${token}`
  );
  return res.data;
};
