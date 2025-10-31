"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Communication {
  id: string
  communication_type: string
  subject: string
  communication_date: string
  message: string
}

export function CommunicationLogsTable() {
  const [communications, setCommunications] = useState<Communication[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCommunications = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("communication_logs")
        .select("*")
        .order("communication_date", { ascending: false })
        .limit(10)

      if (error) {
        console.error("Error fetching communications:", error)
      } else {
        setCommunications(data || [])
      }
      setLoading(false)
    }

    fetchCommunications()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Communications</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-center py-4 text-muted-foreground">Loading...</p>
        ) : communications.length === 0 ? (
          <p className="text-center py-4 text-muted-foreground">No communications found</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {communications.map((comm) => (
                <TableRow key={comm.id}>
                  <TableCell className="capitalize">{comm.communication_type}</TableCell>
                  <TableCell className="font-medium">{comm.subject}</TableCell>
                  <TableCell className="text-sm">{new Date(comm.communication_date).toLocaleDateString()}</TableCell>
                  <TableCell className="text-sm text-muted-foreground truncate max-w-xs">{comm.message}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
