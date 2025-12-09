"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useForm } from "react-hook-form"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/components/ui/input-otp"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form"
import AuthLayout from "./AuthLayout"
import { type OtpSchemaType, useOtpSchema } from "../validations"

interface OtpFormProps {
  otpToken: string
  title: string
  description?: string
  buttonText: string
  onSubmit: (values: OtpSchemaType) => void
  formId: string
  footer?: React.ReactNode
}

const OtpForm: React.FC<OtpFormProps> = ({
  otpToken: _otpToken,
  title,
  description,
  buttonText,
  onSubmit,
  formId,
  footer
}) => {
  const t = useTranslations("AuthPage")
  const otpSchema = useOtpSchema()

  const form = useForm<OtpSchemaType>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: ""
    }
  })

  return (
    <AuthLayout
      title={title}
      description={description}
      form={form}
      onSubmit={onSubmit}
      formId={formId}
      buttonText={buttonText}
      footer={footer}
    >
      <FormField
        control={form.control}
        name="otp"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="mt-2 mb-2 font-medium text-base text-slate-900">
              {t("otpLabel")}
            </FormLabel>
            <FormControl>
              <InputOTP
                maxLength={6}
                {...field}
                pattern="[0-9]*"
                onInput={(e) => {
                  const target = e.target as HTMLInputElement
                  target.value = target.value.replace(/\D/g, "")
                  field.onChange(target.value)
                }}
              >
                <InputOTPGroup className="mx-auto" inputMode="numeric">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </FormControl>
            <FormMessage className="ml-2 text-red-600 text-xs" />
          </FormItem>
        )}
      />
    </AuthLayout>
  )
}

export default OtpForm
