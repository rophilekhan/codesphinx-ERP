"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, DollarSign, TrendingUp } from "lucide-react"

export function DashboardCards() {
  const cards = [
    {
      title: "Total Employees",
      value: "0",
      description: "Active employees",
      icon: Users,
      gradient: "from-blue-500/10 to-blue-600/10",
      icon_color: "text-blue-500",
    },
    {
      title: "Inventory Items",
      value: "0",
      description: "Total products",
      icon: Package,
      gradient: "from-green-500/10 to-emerald-600/10",
      icon_color: "text-green-500",
    },
    {
      title: "Revenue",
      value: "$0.00",
      description: "This month",
      icon: DollarSign,
      gradient: "from-amber-500/10 to-orange-600/10",
      icon_color: "text-amber-500",
    },
    {
      title: "Growth",
      value: "0%",
      description: "Year over year",
      icon: TrendingUp,
      gradient: "from-purple-500/10 to-pink-600/10",
      icon_color: "text-purple-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card
            key={card.title}
            className={`relative overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 bg-gradient-to-br ${card.gradient} bg-card animate-in fade-in slide-in-from-bottom-4 duration-500 delay-${index * 100}`}
          >
            {/* Animated background effect */}
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

            <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-foreground">{card.title}</CardTitle>
              <div className="p-2 rounded-lg bg-background/50 backdrop-blur-sm">
                <Icon className={`h-5 w-5 ${card.icon_color}`} />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {card.value}
              </div>
              <p className="text-xs text-muted-foreground mt-2">{card.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
