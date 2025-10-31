"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, TrendingUp } from "lucide-react"

interface InventoryStats {
  totalProducts: number
  lowStockItems: number
  totalValue: number
  turnoverRate: number
}

export function InventoryStatus() {
  const [stats, setStats] = useState<InventoryStats>({
    totalProducts: 0,
    lowStockItems: 0,
    totalValue: 0,
    turnoverRate: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()
      const { data: products } = await supabase.from("products").select("*")

      if (products) {
        const lowStock = products.filter((p) => p.quantity_in_stock <= p.reorder_level).length
        const totalValue = products.reduce((sum, p) => sum + p.unit_price * p.quantity_in_stock, 0)

        setStats({
          totalProducts: products.length,
          lowStockItems: lowStock,
          totalValue,
          turnoverRate: 0.85, // Mock value
        })
      }
      setLoading(false)
    }

    fetchStats()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value)
  }

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-4 gap-4" />

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Total Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalProducts}</div>
        </CardContent>
      </Card>

      <Card className={stats.lowStockItems > 0 ? "border-red-300" : ""}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-500" />
            Low Stock Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${stats.lowStockItems > 0 ? "text-red-600" : ""}`}>
            {stats.lowStockItems}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(stats.totalValue)}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-500" />
            Turnover Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{(stats.turnoverRate * 100).toFixed(1)}%</div>
        </CardContent>
      </Card>
    </div>
  )
}
