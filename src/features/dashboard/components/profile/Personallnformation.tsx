"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useTranslations } from "next-intl"

import {
  FormInputField,
  FormSelectField,
  SubmitButton
} from "@/shared/components/form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card"
import { Form } from "@/shared/components/ui/form"
import { useAuthStore } from "@/stores/auth-store"
import {
  usePersonalInformationSchema,
  type PersonalInformationSchemaType
} from "../../validations/personal-information.schema"

const PersonalInformation = () => {
  const t = useTranslations("Dashboard.profile")
  const personalInfoSchema = usePersonalInformationSchema()
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)

  const form = useForm<PersonalInformationSchemaType>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      name: user?.name ?? "",
      gender: user?.gender ?? "male",
      age: user?.age ? String(user.age) : ""
    }
  })

  useEffect(() => {
    form.reset({
      name: user?.name ?? "",
      gender: user?.gender ?? "male",
      age: user?.age ? String(user.age) : ""
    })
  }, [user, form])

  const onSubmit = async (values: PersonalInformationSchemaType) => {
    const ageNumber = Number(values.age)

    // Fake delay to simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // TODO : IMPLEMENT API CALL TO UPDATE PERSONAL INFORMATION
    if (user) {
      setUser({
        ...user,
        name: values.name,
        gender: values.gender,
        age: Number.isNaN(ageNumber) ? user.age : ageNumber
      })
    }

    form.reset(values)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormInputField
                name="name"
                label={t("nameLabel")}
                type="text"
                placeHolder={t("namePlaceholder")}
                control={form.control}
                error={!!form.formState.errors.name}
              />

              <FormSelectField
                name="gender"
                id="gender"
                label={t("genderLabel")}
                control={form.control}
                placeholder={t("genderPlaceholder")}
                options={[
                  { label: t("genderOptions.male"), value: "male" },
                  { label: t("genderOptions.female"), value: "female" },
                  { label: t("genderOptions.other"), value: "other" }
                ]}
                error={!!form.formState.errors.gender}
              />

              <FormInputField
                name="age"
                label={t("ageLabel")}
                type="number"
                placeHolder={t("agePlaceholder")}
                control={form.control}
                error={!!form.formState.errors.age}
              />
            </div>

            <div className="mt-6 flex justify-end">
              <SubmitButton
                type="submit"
                isSubmitting={form.formState.isSubmitting}
                disabled={!form.formState.isDirty}
              >
                {t("save")}
              </SubmitButton>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default PersonalInformation
