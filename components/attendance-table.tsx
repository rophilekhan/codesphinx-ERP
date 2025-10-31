"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Attendance {
  id: string
  date: string
  check_in: string | null
  check_out: string | null
  hours_worked: number | null
  status: string
  employee_id: string
}

export function AttendanceTable() {
  const [attendance, setAttendance] = useState<Attendance[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAttendance = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .order("date", { ascending: false })
        .limit(10)

      if (error) {
        console.error("Error fetching attendance:", error)
      } else {
        setAttendance(data || [])
      }
      setLoading(false)
    }

    fetchAttendance()
  }, [])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "outline" | "secondary" | "destructive"> = {
      present: "default",
      absent: "destructive",
      late: "secondary",
      leave: "outline",
    }
    return variants[status] || "outline"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-center py-4 text-muted-foreground">Loading...</p>
        ) : attendance.length === 0 ? (
          <p className="text-center py-4 text-muted-foreground">No attendance records</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                  <TableCell>{record.check_in || "-"}</TableCell>
                  <TableCell>{record.check_out || "-"}</TableCell>
                  <TableCell>{record.hours_worked || "-"}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadge(record.status)}>{record.status}</Badge>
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
