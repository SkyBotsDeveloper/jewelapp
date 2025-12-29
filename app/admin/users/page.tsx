import { createClient } from "@/lib/supabase/server"
import { AdminUsersManager } from "@/components/admin/admin-users-manager"

async function getAdminUsers() {
  const supabase = await createClient()
  const { data, error } = await supabase.from("admin_users").select("*").order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching admin users:", error)
    return []
  }

  return data || []
}

export default async function AdminUsersPage() {
  const adminUsers = await getAdminUsers()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Admin Users</h1>
        <p className="text-muted-foreground">Manage who has access to the admin panel</p>
      </div>

      <AdminUsersManager adminUsers={adminUsers} />
    </div>
  )
}
