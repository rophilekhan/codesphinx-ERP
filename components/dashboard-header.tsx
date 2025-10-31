"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface UserProfile {
  first_name: string
  last_name: string
  email: string
}

export function DashboardHeader() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser()

      if (authUser) {
        const { data } = await supabase
          .from("profiles")
          .select("first_name, last_name, email")
          .eq("id", authUser.id)
          .single()

        setUser(data as UserProfile)
      }
      setLoading(false)
    }

    fetchUser()
  }, [])

  if (loading) return null

  return (
    <div className="border-b border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">Welcome back, {user?.first_name || "User"}!</p>
        </div>
        {user && (
          <div className="text-right">
            <p className="font-medium text-foreground">
              {user.first_name} {user.last_name}
            </p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        )}
      </div>
    </div>
  )
}
