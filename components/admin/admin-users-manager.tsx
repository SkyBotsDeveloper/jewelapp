"use client"

import type React from "react"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Trash2, Shield } from "lucide-react"
import { addAdminUser, removeAdminUser } from "@/app/admin/actions"

interface AdminUser {
  id: string
  email: string
  added_by: string | null
  created_at: string
}

export function AdminUsersManager({ adminUsers }: { adminUsers: AdminUser[] }) {
  const [email, setEmail] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [removingEmail, setRemovingEmail] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsAdding(true)
    setError(null)
    setSuccess(null)

    const result = await addAdminUser(email.trim())

    if (result.error) {
      setError(result.error)
    } else {
      setSuccess(`${email} has been added as an admin`)
      setEmail("")
    }

    setIsAdding(false)
  }

  const handleRemoveAdmin = async (emailToRemove: string) => {
    setRemovingEmail(emailToRemove)
    setError(null)
    setSuccess(null)

    const result = await removeAdminUser(emailToRemove)

    if (result.error) {
      setError(result.error)
    } else {
      setSuccess(`${emailToRemove} has been removed from admins`)
    }

    setRemovingEmail(null)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Add New Admin
          </CardTitle>
          <CardDescription>
            Add a new email address to grant admin access. They must log in with this email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddAdmin} className="flex gap-4">
            <Input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="max-w-md"
              required
            />
            <Button type="submit" disabled={isAdding}>
              {isAdding ? "Adding..." : "Add Admin"}
            </Button>
          </form>
          {error && <p className="text-sm text-destructive mt-2">{error}</p>}
          {success && <p className="text-sm text-green-600 mt-2">{success}</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Admin Users</CardTitle>
          <CardDescription>These email addresses have access to the admin panel</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Added By</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminUsers.map((admin) => {
                const isPrimary = admin.email === "thehiddengem47@gmail.com"

                return (
                  <TableRow key={admin.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {admin.email}
                        {isPrimary && (
                          <Badge variant="default" className="flex items-center gap-1">
                            <Shield className="h-3 w-3" />
                            Primary
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{admin.added_by || "System"}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(admin.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {!isPrimary && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              className="text-destructive bg-transparent"
                              disabled={removingEmail === admin.email}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Remove Admin</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to remove {admin.email} from admin users? They will no longer have
                                access to the admin panel.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleRemoveAdmin(admin.email)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Remove
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
