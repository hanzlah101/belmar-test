export const SESSION_TOKEN_KEY =
  process.env.SESSION_TOKEN_KEY || "session_token"

export const COOKIE_DEFAULT_CONFIG = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: process.env.COOKIE_SECURE === "true" ? "strict" : "none",
  path: "/",
  maxAge: 7 * 24 * 60 * 60
} as const
