"use server"

import { cookies } from "next/headers"
import { SESSION_TOKEN_KEY } from "./config"
import { redirect } from "next/navigation"
import { logout } from "@/features/auth/actions"

// Saving Token
export async function setAuthToken(
  token: string,
  options?: { expiresInDays?: number }
) {
  const cookieStore = await cookies()

  const cookieConfig = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: (options?.expiresInDays ?? 7) * 24 * 60 * 60,
    ...(!token && { expires: new Date(0), maxAge: 0 })
  } as const

  cookieStore.set(SESSION_TOKEN_KEY, token, cookieConfig)
}

// Reading Token
export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies()
  return cookieStore.get(SESSION_TOKEN_KEY)?.value
}

// Removing Token
export async function removeAuthToken() {
  const token = await getAuthToken()
  if (token) logout(token)

  redirect("/api/session")
}
