"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/supabase-js"

export default function SettingsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [fullName, setFullName] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const supabase = getSupabaseBrowserClient()
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        setUser(user)
        setFullName(user.user_metadata?.full_name || "")
      }
    }
    getUser()
  }, [supabase.auth])

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName },
    })

    if (error) {
      setMessage("Error updating profile: " + error.message)
    } else {
      setMessage("Profile updated successfully!")
      router.refresh()
    }
    setLoading(false)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  if (!user) {
    return (
      <div className="bg-card rounded-lg p-6 shadow-sm border">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="bg-card rounded-lg p-6 shadow-sm border">
      <h1 className="text-2xl font-semibold mb-6 text-foreground">Account Settings</h1>

      <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-md">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={user.email || ""} disabled className="bg-muted" />
          <p className="text-xs text-muted-foreground">Email cannot be changed for Google accounts</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        {message && (
          <p className={`text-sm ${message.includes("Error") ? "text-destructive" : "text-green-600"}`}>{message}</p>
        )}

        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </form>

      <div className="mt-12 pt-6 border-t">
        <h2 className="text-lg font-medium mb-4 text-foreground">Danger Zone</h2>
        <Button variant="destructive" onClick={handleSignOut}>
          Sign Out
        </Button>
      </div>
    </div>
  )
}
