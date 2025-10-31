import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { ClientsTable } from "@/components/clients-table"
import { OrdersTable } from "@/components/orders-table"
import { CommunicationLogsTable } from "@/components/communication-logs-table"

export default async function CRMPage() {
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
          <h2 className="text-2xl font-bold text-foreground">CRM & Clients</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage clients, orders, and communications</p>
        </div>
        <div className="p-6 space-y-6">
          <ClientsTable />
          <OrdersTable />
          <CommunicationLogsTable />
        </div>
      </main>
    </div>
  )
}
