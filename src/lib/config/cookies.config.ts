export const SESSION_TOKEN_KEY =
  process.env.SESSION_TOKEN_KEY || "session_token"

export const COOKIE_DEFAULT_CONFIG = {
  httpOnly: true,
  secure: false, // TODO: Change to true in production
  sameSite: "strict",
  path: "/",
  maxAge: 7 * 24 * 60 * 60
} as const
