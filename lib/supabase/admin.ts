import { createClient } from "@/lib/supabase/server"

export async function isUserAdmin(email: string): Promise<boolean> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("admin_users").select("email").eq("email", email.toLowerCase()).single()

  return !error && !!data
}

export async function getAdminUser() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user?.email) {
    return null
  }

  const isAdmin = await isUserAdmin(user.email)

  if (!isAdmin) {
    return null
  }

  return user
}
