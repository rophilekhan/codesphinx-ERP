"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface SalesData {
  month: string
  sales: number
  orders: number
}

export function SalesChart() {
  const [data, setData] = useState<SalesData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      // Mock data for chart - in production, calculate from actual invoice data
      const mockData = [
        { month: "Jan", sales: 4000, orders: 24 },
        { month: "Feb", sales: 3000, orders: 18 },
        { month: "Mar", sales: 2000, orders: 20 },
        { month: "Apr", sales: 2780, orders: 25 },
        { month: "May", sales: 1890, orders: 15 },
        { month: "Jun", sales: 2390, orders: 22 },
      ]
      setData(mockData)
      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) return <div className="h-80 bg-muted animate-pulse rounded-lg" />

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Sales & Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#3b82f6" />
            <Bar dataKey="orders" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
