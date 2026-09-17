"use client"

import { useEffect, useState } from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { UserManagementTable } from "@/components/admin/user-management-table"
import { AddUserDialog } from "@/components/admin/add-user-dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          redirect("/auth/login")
        }

        // Check if user is superadmin
        const { data: profile } = await supabase.from("profiles").select("is_superadmin").eq("id", user.id).single()

        if (!profile?.is_superadmin) {
          redirect("/dashboard")
        }

        // Fetch all users with their roles
        const { data: profilesData, error } = await supabase
          .from("profiles")
          .select("*, role:role_id(id, name, description)")
          .order("created_at", { ascending: false })

        if (error) {
          console.error("[v0] Error fetching users:", error)
        } else {
          setUsers(profilesData || [])
        }
      } catch (err) {
        console.error("[v0] Fetch users error:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const handleUserAdded = async () => {
    setShowAddDialog(false)
    // Refresh users list
    const { data: profilesData } = await supabase
      .from("profiles")
      .select("*, role:role_id(id, name, description)")
      .order("created_at", { ascending: false })
    if (profilesData) {
      setUsers(profilesData)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-64 overflow-y-auto">
        <DashboardHeader />
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
              <p className="text-muted-foreground mt-2">Manage system users and their roles</p>
            </div>
            <Button onClick={() => setShowAddDialog(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{users.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Active users in system</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{users.filter((u) => u.is_active).length}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently active</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Inactive Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{users.filter((u) => !u.is_active).length}</div>
                <p className="text-xs text-muted-foreground mt-1">Deactivated accounts</p>
              </CardContent>
            </Card>
          </div>

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Users</CardTitle>
              <CardDescription>View and manage all system users and their permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <UserManagementTable users={users} loading={loading} onUserUpdate={handleUserAdded} />
            </CardContent>
          </Card>
        </div>

        {/* Add User Dialog */}
        <AddUserDialog open={showAddDialog} onOpenChange={setShowAddDialog} onUserAdded={handleUserAdded} />
      </main>
    </div>
  )
}
