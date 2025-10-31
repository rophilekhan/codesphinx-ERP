import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { FinanceSummary } from "@/components/finance-summary"
import { InvoicesTable } from "@/components/invoices-table"
import { ExpensesTable } from "@/components/expenses-table"

export default async function FinancePage() {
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
          <h2 className="text-2xl font-bold text-foreground">Finance & Accounting</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage invoices, expenses, and financial reports</p>
        </div>
        <div className="p-6 space-y-6">
          <FinanceSummary />
          <InvoicesTable />
          <ExpensesTable />
        </div>
      </main>
    </div>
  )
}
