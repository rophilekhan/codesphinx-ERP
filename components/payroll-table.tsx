"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Payroll {
  id: string
  employee_id: string
  payroll_period_start: string
  payroll_period_end: string
  base_salary: number
  allowances: number
  deductions: number
  net_salary: number
  status: string
}

export function PayrollTable() {
  const [payroll, setPayroll] = useState<Payroll[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPayroll = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("payroll")
        .select("*")
        .order("payroll_period_start", { ascending: false })
        .limit(5)

      if (error) {
        console.error("Error fetching payroll:", error)
      } else {
        setPayroll(data || [])
      }
      setLoading(false)
    }

    fetchPayroll()
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Payroll</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-center py-4 text-muted-foreground">Loading...</p>
        ) : payroll.length === 0 ? (
          <p className="text-center py-4 text-muted-foreground">No payroll records</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Period</TableHead>
                <TableHead>Base Salary</TableHead>
                <TableHead>Allowances</TableHead>
                <TableHead>Deductions</TableHead>
                <TableHead>Net Salary</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payroll.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="text-sm">
                    {new Date(record.payroll_period_start).toLocaleDateString()} -{" "}
                    {new Date(record.payroll_period_end).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{formatCurrency(record.base_salary)}</TableCell>
                  <TableCell className="text-green-600">+{formatCurrency(record.allowances)}</TableCell>
                  <TableCell className="text-red-600">-{formatCurrency(record.deductions)}</TableCell>
                  <TableCell className="font-semibold">{formatCurrency(record.net_salary)}</TableCell>
                  <TableCell>
                    <Badge variant={record.status === "processed" ? "default" : "outline"}>{record.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
