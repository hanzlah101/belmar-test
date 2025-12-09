import { getAuthToken, removeAuthToken } from "@/lib/cookies"
import { redirect } from "@/i18n/navigation"
import { InitializeAuthProvider } from "@/providers/InitializeAuthProvider"
import { getUser } from "@/features/auth/actions"
import { getLocale } from "next-intl/server"
import DashboardSidebar from "@/features/dashboard/shared/DashboardSidebar"
import DashboardHeader from "@/features/dashboard/shared/DashboardHeader"

const DashboardRootLayout: React.FC<{ children: React.ReactNode }> = async ({
  children
}) => {
  const [token, locale] = await Promise.all([getAuthToken(), getLocale()])

  if (!token) {
    await removeAuthToken()
    redirect({ href: "/login", locale: locale || "en" })
    return
  }

  const response = await getUser(token)

  if (!(response.success && response.user)) {
    await removeAuthToken()
    redirect({ href: "/auth/login", locale: locale || "en" })
    return
  }

  return (
    <InitializeAuthProvider user={response.user} token={token}>
      <div className="flex">
        <DashboardSidebar isPatient={response.user.role === "PATIENT"} />
        <main className="flex-1">
          <DashboardHeader />
          {children}
        </main>
      </div>
    </InitializeAuthProvider>
  )
}

export default DashboardRootLayout
