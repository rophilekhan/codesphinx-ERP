"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Wallet, PieChart } from "lucide-react"

interface Summary {
  totalInvoiced: number
  totalExpenses: number
  totalPayroll: number
  netRevenue: number
}

export function FinanceSummary() {
  const [summary, setSummary] = useState<Summary>({
    totalInvoiced: 0,
    totalExpenses: 0,
    totalPayroll: 0,
    netRevenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      const supabase = createClient()

      // Fetch invoice totals
      const { data: invoices } = await supabase.from("invoices").select("total_amount")
      const totalInvoiced = invoices?.reduce((sum, inv) => sum + (inv.total_amount || 0), 0) || 0

      // Fetch expense totals
      const { data: expenses } = await supabase.from("expenses").select("amount")
      const totalExpenses = expenses?.reduce((sum, exp) => sum + (exp.amount || 0), 0) || 0

      // Fetch payroll totals
      const { data: payroll } = await supabase.from("payroll").select("net_salary")
      const totalPayroll = payroll?.reduce((sum, p) => sum + (p.net_salary || 0), 0) || 0

      const netRevenue = totalInvoiced - totalExpenses - totalPayroll

      setSummary({
        totalInvoiced,
        totalExpenses,
        totalPayroll,
        netRevenue,
      })
      setLoading(false)
    }

    fetchSummary()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Invoiced</CardTitle>
          <Wallet className="h-5 w-5 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{formatCurrency(summary.totalInvoiced)}</div>
          <p className="text-xs text-muted-foreground mt-1">Income from invoices</p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <TrendingDown className="h-5 w-5 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{formatCurrency(summary.totalExpenses)}</div>
          <p className="text-xs text-muted-foreground mt-1">Operating expenses</p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Payroll</CardTitle>
          <PieChart className="h-5 w-5 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">{formatCurrency(summary.totalPayroll)}</div>
          <p className="text-xs text-muted-foreground mt-1">Employee salaries</p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Net Revenue</CardTitle>
          <TrendingUp className={`h-5 w-5 ${summary.netRevenue >= 0 ? "text-green-500" : "text-red-500"}`} />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${summary.netRevenue >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(summary.netRevenue)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Profit after expenses</p>
        </CardContent>
      </Card>
    </div>
  )
}
