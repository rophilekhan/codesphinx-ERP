"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface User {
  id: string
  email: string
  first_name?: string
  last_name?: string
  role?: { id: string; name: string; description: string }
  is_active: boolean
  created_at: string
  phone?: string
  department?: string
  position?: string
}

interface UserDetailsDialogProps {
  user: User
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserDetailsDialog({ user, open, onOpenChange }: UserDetailsDialogProps) {
  const getRoleBadgeColor = (roleName?: string) => {
    switch (roleName?.toLowerCase()) {
      case "admin":
        return "bg-red-100 text-red-800"
      case "manager":
        return "bg-blue-100 text-blue-800"
      case "finance":
        return "bg-green-100 text-green-800"
      case "hr":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
          <DialogDescription>View complete user information</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">
                  {user.first_name || user.last_name ? `${user.first_name} ${user.last_name}` : "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                {user.role ? (
                  <div className="mt-1">
                    <Badge className={getRoleBadgeColor(user.role.name)}>{user.role.name}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">{user.role.description}</p>
                  </div>
                ) : (
                  <Badge variant="outline">No Role Assigned</Badge>
                )}
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant={user.is_active ? "default" : "secondary"}>
                  {user.is_active ? "Active" : "Inactive"}
                </Badge>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{user.department || "Not Assigned"}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Position</p>
                <p className="font-medium">{user.position || "Not Assigned"}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{user.phone || "Not Provided"}</p>
              </div>

              <div className="pt-3 border-t">
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-medium">{new Date(user.created_at).toLocaleDateString()}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">User ID</p>
                <p className="font-mono text-xs text-muted-foreground">{user.id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
