import type React from "react"
import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import Link from "next/link"
import { ShoppingBag, Heart, Settings } from "lucide-react"

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-card rounded-lg p-6 shadow-sm border">
              <div className="flex items-center gap-3 mb-6">
                {user.user_metadata?.avatar_url ? (
                  <img
                    src={user.user_metadata.avatar_url || "/placeholder.svg"}
                    alt={user.user_metadata?.full_name || "User"}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-medium">
                    {(user.user_metadata?.full_name?.[0] || user.email?.[0] || "U").toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-foreground">
                    {user.user_metadata?.full_name || user.email?.split("@")[0]}
                  </p>
                  <p className="text-sm text-muted-foreground truncate max-w-[150px]">{user.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                <Link
                  href="/account/orders"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors text-foreground"
                >
                  <ShoppingBag className="h-5 w-5" />
                  My Orders
                </Link>
                <Link
                  href="/account/wishlist"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors text-foreground"
                >
                  <Heart className="h-5 w-5" />
                  Wishlist
                </Link>
                <Link
                  href="/account/settings"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors text-foreground"
                >
                  <Settings className="h-5 w-5" />
                  Settings
                </Link>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
