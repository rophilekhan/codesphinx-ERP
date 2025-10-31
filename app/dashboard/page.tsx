import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardCards } from "@/components/dashboard-cards"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-64 overflow-y-auto">
        <DashboardHeader />
        <DashboardCards />
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-medium mb-2">Recent Activities</h4>
              <p className="text-sm text-muted-foreground">No recent activities</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-medium mb-2">System Status</h4>
              <p className="text-sm text-green-600">All systems operational</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
