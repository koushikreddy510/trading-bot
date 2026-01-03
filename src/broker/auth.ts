import axios from "axios";
import CryptoJS from "crypto-js";
import speakeasy from "speakeasy";
import redis from "../infra/redis";
import { URL } from "url";

const SES_URL = "https://authapi.flattrade.in/auth/session";
const AUTH_URL = "https://authapi.flattrade.in/ftauth";
const TOKEN_URL = "https://authapi.flattrade.in/trade/apitoken";

const headerJson = {
  "User-Agent": "",
  Referer: "https://auth.flattrade.in/",
};

interface TokenResponse {
  token: string;
}

export const generateToken = async (): Promise<string> => {
  console.log("🔐 Generating Flattrade token");

  const sessionResp = await axios.post<string>(SES_URL, null, {
    headers: headerJson,
  });
  const sid = sessionResp.data;

  const totp = speakeasy.totp({
    secret: process.env.FLAT_TOTP_KEY!,
    encoding: "base32",
  });

  const passwordHash = CryptoJS.SHA256(
    process.env.FLAT_PASSWORD!
  ).toString();

  const loginPayload = {
    UserName: process.env.FLAT_USER_ID!,
    Password: passwordHash,
    PAN_DOB: totp,
    App: "",
    ClientID: "",
    Key: "",
    APIKey: process.env.FLAT_API_KEY!,
    Sid: sid,
  };

  console.log("ENV Check:", {
    apiKey: process.env.FLAT_API_KEY,
    userId: process.env.FLAT_USER_ID,
    hasSecret: !!process.env.FLAT_API_SECRET,
    hasTotp: !!process.env.FLAT_TOTP_KEY
  })

  const loginResp = await axios.post(AUTH_URL, loginPayload);
  console.log("loginResp --- ", loginResp?.data);
  const redirectUrl = loginResp.data.RedirectURL;

  const parsed = new URL(redirectUrl);
  const requestCode = parsed.searchParams.get("code");

  if (!requestCode) {
    throw new Error("Request code not found in redirect URL");
  }

  const apiSecretRaw =
    process.env.FLAT_API_KEY! +
    requestCode +
    process.env.FLAT_API_SECRET!;

  const apiSecretHash = CryptoJS.SHA256(apiSecretRaw).toString();

  const tokenResp = await axios.post<TokenResponse>(TOKEN_URL, {
    api_key: process.env.FLAT_API_KEY!,
    request_code: requestCode,
    api_secret: apiSecretHash,
  });

  const token = tokenResp.data.token;

  await redis.set("auth:flattrade:token", token);
  await redis.set(
    "auth:flattrade:generated_at",
    Date.now().toString()
  );

  console.log("✅ Token generated & stored in Redis");
  return token;
};

export const getToken = async (): Promise<string> => {
  const token = await redis.get("auth:flattrade:token");
  if (token) return token;

  return generateToken();
};
