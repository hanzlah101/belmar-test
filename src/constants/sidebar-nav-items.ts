import {
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CreditCard,
  FileText,
  FileWarning,
  Home,
  Mail,
  Receipt,
  Settings,
  Shield,
  User,
  UserCog,
  UserMinus,
  UserPlus,
  Users
} from "lucide-react"

export const PATIENT_NAV_ITEMS = [
  { href: "dashboard/patient", label: "Dashboard", icon: Home },

  // Appointments
  {
    href: "dashboard/patient/appointments",
    label: "Appointments",
    icon: Calendar
  },

  // Reports
  {
    href: "dashboard/patient/reports",
    label: "Medical Reports",
    icon: FileText
  },

  // Payments / Receipts
  {
    href: "dashboard/patient/payment-receipts",
    label: "Receipts",
    icon: Receipt
  },

  // Profile
  { href: "dashboard/patient/profile", label: "Profile", icon: User }
]

export const ADMIN_NAV_ITEMS = [
  { href: "dashboard/admin", label: "Dashboard", icon: Home },

  // User Management
  { href: "dashboard/admin/users", label: "Users", icon: Users },
  {
    href: "dashboard/admin/users/create",
    label: "Create User",
    icon: UserPlus
  },
  {
    href: "dashboard/admin/users/revoked",
    label: "Revoked Users",
    icon: UserMinus
  },

  // Email Management
  {
    href: "dashboard/admin/email-templates",
    label: "Email Templates",
    icon: Mail
  },
  {
    href: "dashboard/admin/email-automation",
    label: "Automations",
    icon: Mail
  },

  // Staff Management
  { href: "dashboard/admin/staff", label: "Staff", icon: UserCog },
  {
    href: "dashboard/admin/staff/sessions",
    label: "Staff Sessions",
    icon: Shield
  },
  {
    href: "dashboard/admin/staff/roles",
    label: "Manage Roles",
    icon: Settings
  },

  // Appointment Management
  {
    href: "dashboard/admin/appointments",
    label: "Appointments",
    icon: CalendarDays
  },
  {
    href: "dashboard/admin/appointments/calendar",
    label: "Calendar View",
    icon: CalendarCheck
  },
  {
    href: "dashboard/admin/appointments/pending",
    label: "Pending Approvals",
    icon: CalendarClock
  },

  // Payment Management
  { href: "dashboard/admin/payments", label: "Payments", icon: CreditCard },
  {
    href: "dashboard/admin/payment-receipts",
    label: "Receipts",
    icon: Receipt
  },
  {
    href: "dashboard/admin/refunds",
    label: "Refund Requests",
    icon: FileWarning
  },

  // Reports
  { href: "dashboard/admin/reports", label: "Reports", icon: FileText },
  {
    href: "dashboard/admin/reports/upload",
    label: "Upload Reports",
    icon: FileText
  },
  {
    href: "dashboard/admin/reports/review",
    label: "Review Reports",
    icon: FileWarning
  },

  // Profile Settings
  { href: "dashboard/admin/profile", label: "Profile", icon: UserCog }
]
