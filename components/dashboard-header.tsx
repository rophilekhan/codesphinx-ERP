"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Clock } from "lucide-react"

interface UserProfile {
  first_name: string
  last_name: string
  email: string
}

export function DashboardHeader() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState<string>("")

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

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  if (loading) return null

  return (
    <div className="relative overflow-hidden border-b border-border/50 bg-gradient-to-r from-card via-card/95 to-card/90 p-6 backdrop-blur-sm">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/30 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-accent/20 blur-3xl"></div>
      </div>

      <div className="relative flex items-center justify-between">
        <div className="flex-1 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
          <p className="mt-2 text-sm text-muted-foreground transition-smooth">
            Welcome back, <span className="font-semibold text-primary">{user?.first_name || "User"}</span>!
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-6 animate-slide-in-from-right delay-100">
            <div className="text-right">
              <p className="font-semibold text-foreground">
                {user.first_name} {user.last_name}
              </p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg glass-dark px-4 py-2">
              <Clock className="h-4 w-4 text-primary animate-float-up" />
              <p className="text-sm font-medium text-foreground tabular-nums">{currentTime}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
