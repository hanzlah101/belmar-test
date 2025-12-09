import { getAuthToken, removeAuthToken } from "@/lib/cookies"
import { redirect } from "@/i18n/navigation"
import { InitializeAuthProvider } from "@/providers/InitializeAuthProvider"
import { getUser } from "@/features/auth/actions"
import { getLocale } from "next-intl/server"
import DashboardSidebar from "@/features/dashboard/components/DashboardSidebar"
import DashboardHeader from "@/features/dashboard/components/DashboardHeader"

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
    redirect({ href: "/login", locale: locale || "en" })
    return
  }

  return (
    <InitializeAuthProvider user={response.user} token={token}>
      <div className="flex h-screen overflow-hidden">
        <DashboardSidebar isPatient={response.user.role === "PATIENT"} />

        {/* Right side */}
        <main className="flex h-screen flex-1 flex-col">
          <DashboardHeader />

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">{children}</div>
        </main>
      </div>
    </InitializeAuthProvider>
  )
}

export default DashboardRootLayout
