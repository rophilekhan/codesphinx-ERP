import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { SalesChart } from "@/components/sales-chart"
import { ExpenseDistribution } from "@/components/expense-distribution"
import { EmployeeStats } from "@/components/employee-stats"
import { InventoryStatus } from "@/components/inventory-status"

export default async function ReportsPage() {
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
        <div className="border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-sm text-muted-foreground mt-1">View comprehensive business analytics and insights</p>
        </div>
        <div className="p-6 space-y-6">
          <InventoryStatus />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SalesChart />
            <ExpenseDistribution />
          </div>
          <EmployeeStats />
        </div>
      </main>
    </div>
  )
}
