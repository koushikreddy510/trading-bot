export interface ApiResponse {
  stat: "Ok" | "Not_Ok";
  request_time?: string;
  emsg?: string;
}

export interface PlaceOrderRequest {
  uid: string;
  actid: string;
  exch: string;
  tsym: string;
  qty: number;
  prc: number;
  trgprc?: number;
  prd: string;
  trantype: "B" | "S";
  prctyp: "LMT" | "MKT" | "SL-LMT" | "SL-MKT";
  ret: string;
}

export interface PlaceOrderResponse extends ApiResponse {
  norenordno?: string;
}

export interface ModifyOrderRequest {
  uid: string;
  exch: string;
  tsym: string;
  norenordno: string;
  newquantity: number;
  newprice_type: string;
  newprice: number;
  newtrigger_price?: number;
}

export interface ModifyOrderResponse extends ApiResponse {
  result?: string;
}

export interface CancelOrderRequest {
  uid: string;
  norenordno: string;
}

export interface CancelOrderResponse extends ApiResponse {
  result?: string;
}

export interface Position {
  exch: string;
  tsym: string;
  netqty: string;
  avgprc: string;
  prd: string;
}

export interface PositionBookResponse extends ApiResponse {
  data?: Position[];
}

export interface OrderBookEntry {
  stat: "Ok";
  exch: string;
  tsym: string;
  norenordno: string;
  prc: string;
  qty: string;
  status: string;
  trantype: "B" | "S";
  prctyp: string;
  avgprc: string;
}

export type OrderBookResponse = OrderBookEntry[];

