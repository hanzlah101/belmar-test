"use server"
import { api } from "@/lib/api"

/**
 * Update user's email or phone.
 */
export const updateContact = async (
  identifier: "email" | "phone",
  contact: string,
  sessionToken: string | null
) => {
  const response = await api.user.contact.$put(
    {
      json: {
        [identifier]: contact
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Cancel a pending contact (email/phone) update.
 */
export const cancelContactUpdate = async (sessionToken: string | null) => {
  const response = await api.user.contact.cancel.$put(undefined, {
    headers: {
      authorization: `Bearer ${sessionToken}`
    }
  })
  return await response.json()
}

/**
 * Verify OTP for email or phone update.
 */
export const verifyContact = async (
  token: string,
  code: string,
  identifier: "email" | "phone",
  contact: string,
  sessionToken: string | null
) => {
  const response = await api.user.contact["verify-otp"].$put(
    {
      query: {
        token,
        purpose:
          identifier === "email"
            ? "email_change_verification"
            : "phone_change_verification"
      },
      json: {
        code,
        [identifier]: contact
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Update user's password.
 */
export const updatePassword = async (
  currentPassword: string,
  newPassword: string,
  sessionToken: string | null
) => {
  const response = await api.user.password.$put(
    {
      json: {
        currentPassword,
        newPassword
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Update user's profile.
 */
export const updateProfile = async (
  data: {
    name?: string
    age?: number
    gender?: "male" | "female" | "other"
    profilePic?: string
  },
  sessionToken: string | null
) => {
  const response = await api.user.$put(
    {
      json: data
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}
