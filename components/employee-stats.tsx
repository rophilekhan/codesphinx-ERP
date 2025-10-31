"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface EmployeeData {
  month: string
  headcount: number
  newHires: number
}

export function EmployeeStats() {
  const [data, setData] = useState<EmployeeData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for employee trends
    const mockData = [
      { month: "Jan", headcount: 45, newHires: 2 },
      { month: "Feb", headcount: 46, newHires: 1 },
      { month: "Mar", headcount: 48, newHires: 2 },
      { month: "Apr", headcount: 50, newHires: 2 },
      { month: "May", headcount: 52, newHires: 2 },
      { month: "Jun", headcount: 54, newHires: 2 },
    ]
    setData(mockData)
    setLoading(false)
  }, [])

  if (loading) return <div className="h-80 bg-muted animate-pulse rounded-lg" />

  return (
    <Card>
      <CardHeader>
        <CardTitle>Headcount & New Hires</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="headcount" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="newHires" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
