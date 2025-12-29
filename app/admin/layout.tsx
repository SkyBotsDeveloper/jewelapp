import type React from "react"
import { redirect } from "next/navigation"
import { getAdminUser } from "@/lib/supabase/admin"
import { AdminSidebar } from "@/components/admin/admin-sidebar"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = await getAdminUser()

  if (!adminUser) {
    redirect("/login?error=unauthorized&message=Admin access required")
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar userEmail={adminUser.email!} />
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
