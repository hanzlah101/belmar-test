"use client"

import Image from "next/image"
import type React from "react"
import type { UseFormReturn } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { Form } from "@/components/ui/form"

interface AuthLayoutProps<T extends Record<string, unknown>> {
  title: string
  description?: string
  form: UseFormReturn<T>
  onSubmit: (values: T) => void
  formId: string
  buttonText: string
  children: React.ReactNode
  footer?: React.ReactNode
  showLogo?: boolean
}

const AuthLayout = <T extends Record<string, unknown>>({
  title,
  description,
  form,
  onSubmit,
  formId,
  buttonText,
  children,
  footer,
  showLogo = true
}: AuthLayoutProps<T>): React.ReactElement => (
  <div className="flex min-h-screen items-center justify-center overflow-y-auto p-4 py-16">
    <Card className="w-full rounded-2xl border-0 pb-0 shadow-xl sm:max-w-md">
      <CardHeader className="space-y-2">
        {showLogo && (
          <Image src="/logo.avif" alt="App Logo" width={100} height={32} />
        )}

        <CardTitle className="font-bold text-3xl text-slate-900">
          {title}
        </CardTitle>

        {description && (
          <CardDescription className="text-base text-slate-600">
            {description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            id={formId}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5"
          >
            {children}
          </form>
        </Form>

        <div className="flex flex-col gap-3 rounded-b-2xl px-1 py-6">
          <Button
            type="submit"
            form={formId}
            className="w-full rounded-lg font-medium text-white transition-all hover:shadow-lg"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Loading..." : buttonText}
          </Button>
          {footer}
        </div>
      </CardContent>
    </Card>
  </div>
)

export default AuthLayout
