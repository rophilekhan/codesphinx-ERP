import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, Globe, TrendingUp } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Check if user is superadmin
  const { data: profile } = await supabase.from("profiles").select("is_superadmin").eq("id", user.id).single()

  if (!profile?.is_superadmin) {
    redirect("/dashboard")
  }

  // Fetch admin statistics
  const { data: companiesData } = await supabase.from("companies").select("id").eq("is_active", true)

  const { data: branchesData } = await supabase.from("branches").select("id").eq("is_active", true)

  const { data: usersData } = await supabase.from("profiles").select("id").eq("is_active", true)

  const adminCards = [
    {
      title: "Total Companies",
      value: companiesData?.length || 0,
      description: "Active companies",
      icon: Building2,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Total Branches",
      value: branchesData?.length || 0,
      description: "Across all companies",
      icon: Globe,
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Total Users",
      value: usersData?.length || 0,
      description: "Active system users",
      icon: Users,
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "System Health",
      value: "100%",
      description: "All systems operational",
      icon: TrendingUp,
      color: "from-amber-500 to-orange-600",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-64 overflow-y-auto">
        <DashboardHeader />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {adminCards.map((card, index) => {
            const Icon = card.icon
            return (
              <Card
                key={card.title}
                className={`relative overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:scale-105 bg-gradient-to-br ${card.color}/10 animate-in fade-in slide-in-from-bottom-4 duration-500`}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${card.color}`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-3xl font-bold">{card.value}</div>
                  <p className="text-xs text-muted-foreground mt-2">{card.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
