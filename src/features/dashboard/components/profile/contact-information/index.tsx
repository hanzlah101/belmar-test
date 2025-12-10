"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { Mail, Phone } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card"
import { Button } from "@/shared/components/ui/button"
import { useAuthStore } from "@/stores/auth-store"
import ChangeContactDialog from "./ChangeContactDialog"
import OtpDialog from "./OtpDialogForm"
import { toast } from "sonner"
import type { OtpSchemaType } from "@/shared/schema"

const ContactInformation = () => {
  const t = useTranslations("Dashboard.contactInfo")
  const user = useAuthStore((s) => s.user)
  const [otpToken, setOtpToken] = useState<string | null>(null)
  const [selectedContact, setSelectedContact] = useState<
    "EMAIL" | "PHONE" | null
  >(null)
  const [identifier, setIdentifier] = useState<string>("")

  const handleSubmit = async (values: { contact: string }) => {
    try {
      if (selectedContact === "EMAIL") {
        console.log("update email", values.contact)
      } else {
        console.log("update phone", values.contact)
      }
      setIdentifier(values.contact)

      // Fake delay to simulate API call
      await new Promise((res) => setTimeout(res, 2000))

      // TODO : Call the API to update the contact

      setSelectedContact(null)
      setOtpToken("as")
    } catch (error) {
      console.error(error)
    }
  }

  const handleOtpSubmit = async (values: OtpSchemaType) => {
    try {
      console.log("otp", values.otp)
      // Fake delay to simulate API call
      await new Promise((res) => setTimeout(res, 2000))

      // TODO : Call the API to verify the OTP

      setOtpToken(null)
      toast.success("Contact updated successfully")
    } catch (error) {
      console.error(error)
      toast.error("OTP verification failed")
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Email Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 opacity-70" />
              <div className="flex flex-col">
                <span className="font-medium text-sm">{t("emailLabel")}</span>
                <span className="text-muted-foreground text-sm">
                  {user?.email || t("notSet")}
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedContact("EMAIL")}
            >
              {t("edit")}
            </Button>
          </div>

          {/* Mobile Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 opacity-70" />
              <div className="flex flex-col">
                <span className="font-medium text-sm">{t("phoneLabel")}</span>
                <span className="text-muted-foreground text-sm">
                  {user?.phone || t("notSet")}
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedContact("PHONE")}
            >
              {t("edit")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ChangeContactDialog
        open={!!selectedContact}
        onOpenChange={(state) => !state && setSelectedContact(null)}
        variant={selectedContact ? selectedContact : "EMAIL"}
        onSubmit={handleSubmit}
      />

      <OtpDialog
        open={!!otpToken}
        onOpenChange={(state) => !state && setOtpToken(null)}
        title={t("otpTitle")}
        description={t("otpDescription", {
          identifier
        })}
        buttonText={t("otpButton")}
        onSubmit={handleOtpSubmit}
      />
    </>
  )
}

export default ContactInformation
