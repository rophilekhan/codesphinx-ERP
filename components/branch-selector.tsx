"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2 } from "lucide-react"

interface Branch {
  id: string
  branch_name: string
  branch_code: string
  city: string
}

interface Company {
  id: string
  company_name: string
  branches: Branch[]
}

export function BranchSelector() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [selectedBranch, setSelectedBranch] = useState<string>("")
  const [isOpen, setIsOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchCompaniesAndBranches = async () => {
      try {
        const { data: userProfile } = await supabase.from("profiles").select("is_superadmin, company_id").single()

        let query = supabase.from("companies").select("id, company_name, branches(id, branch_name, branch_code, city)")

        if (!userProfile?.is_superadmin) {
          query = query.eq("id", userProfile?.company_id)
        }

        const { data } = await query
        if (data) {
          setCompanies(data as unknown as Company[])
          if (data.length > 0 && data[0].branches?.length > 0) {
            setSelectedBranch(data[0].branches[0].id)
          }
        }
      } catch (error) {
        console.error("Error fetching branches:", error)
      }
    }

    fetchCompaniesAndBranches()
  }, [])

  const allBranches = companies.flatMap((company) =>
    (company.branches || []).map((branch) => ({ ...branch, companyName: company.company_name })),
  )

  const currentBranch = allBranches.find((b) => b.id === selectedBranch)

  return (
    <div className="relative">
      <Button
        variant="outline"
        className="w-full justify-start gap-2 animate-in fade-in duration-300 bg-transparent"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Building2 className="h-4 w-4" />
        <span className="truncate">{currentBranch?.branch_name || "Select Branch"}</span>
      </Button>

      {isOpen && (
        <Card className="absolute top-full mt-2 w-full min-w-[300px] z-50 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Select Branch</CardTitle>
          </CardHeader>
          <CardContent className="max-h-64 overflow-y-auto space-y-2">
            {companies.map((company) => (
              <div key={company.id} className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground px-2">{company.company_name}</p>
                {company.branches?.map((branch) => (
                  <Button
                    key={branch.id}
                    variant={selectedBranch === branch.id ? "default" : "ghost"}
                    className="w-full justify-start text-sm gap-2 transition-all duration-200"
                    onClick={() => {
                      setSelectedBranch(branch.id)
                      setIsOpen(false)
                    }}
                  >
                    <Building2 className="h-3 w-3" />
                    <span>{branch.branch_name}</span>
                    {branch.city && <span className="text-xs text-muted-foreground">({branch.city})</span>}
                  </Button>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
