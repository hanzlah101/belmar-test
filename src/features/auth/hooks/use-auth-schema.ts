import { useTranslations } from "next-intl"
import { z } from "zod"

const PHONE_REGEX = /^[0-9]{10,15}$/

export function useLoginSchema() {
  const t = useTranslations("AuthPage")

  return z
    .object({
      email: z.string().optional().or(z.literal("")),
      phone: z.string().optional().or(z.literal("")),
      password: z.string().min(6, t("passwordMin", { count: "6" }))
    })
    .superRefine((data, ctx) => {
      const email = data.email?.trim() ?? ""
      const phone = data.phone?.trim() ?? ""

      const hasEmail = email.length > 0
      const hasPhone = phone.length > 0

      // 1. Require at least one
      if (!(hasEmail || hasPhone)) {
        ctx.addIssue({
          code: "custom",
          message: t("emailOrPhoneRequired"),
          path: ["email"]
        })
        ctx.addIssue({
          code: "custom",
          message: t("emailOrPhoneRequired"),
          path: ["phone"]
        })
        return
      }

      // 2. Validate email only if present
      if (hasEmail) {
        const valid = z.string().email().safeParse(email)
        if (!valid.success) {
          ctx.addIssue({
            code: "custom",
            message: t("invalidEmail"),
            path: ["email"]
          })
        }
      }

      // 3. Validate phone only if present
      if (hasPhone) {
        const valid = z.string().regex(PHONE_REGEX).safeParse(phone)
        if (!valid.success) {
          ctx.addIssue({
            code: "custom",
            message: t("invalidPhone"),
            path: ["phone"]
          })
        }
      }
    })
}

export type LoginSchema = z.infer<ReturnType<typeof useLoginSchema>>
