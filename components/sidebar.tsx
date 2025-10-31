"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Users,
  Package,
  DollarSign,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Building2,
  Crown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { BranchSelector } from "@/components/branch-selector"

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { label: "HR & Payroll", href: "/hr", icon: Users },
  { label: "Inventory", href: "/inventory", icon: Package },
  { label: "Finance", href: "/finance", icon: DollarSign },
  { label: "CRM", href: "/crm", icon: FileText },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
]

const adminMenuItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: BarChart3 },
  { label: "Companies", href: "/admin/companies", icon: Building2 },
  { label: "Branches", href: "/admin/branches", icon: Building2 },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Settings", href: "/admin/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isSuperAdmin, setIsSuperAdmin] = useState(false)
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        if (user) {
          setUserEmail(user.email || "")

          const { data: profile } = await supabase
            .from("profiles")
            .select("is_superadmin, first_name, last_name")
            .eq("id", user.id)
            .single()

          if (profile) {
            setIsSuperAdmin(profile.is_superadmin)
            setUserName(`${profile.first_name || ""} ${profile.last_name || ""}`.trim() || user.email || "User")
          }
        }
      } catch (error) {
        console.error("Error checking user:", error)
      }
    }

    checkUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  const currentMenuItems = isSuperAdmin ? adminMenuItems : menuItems
  const isAdminRoute = pathname?.startsWith("/admin")

  return (
    <>
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button variant="outline" size="icon" onClick={() => setIsOpen(!isOpen)} className="animate-in fade-in">
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-64 transform border-r border-border bg-gradient-to-b from-card to-card/95 backdrop-blur-sm transition-all duration-500 ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex h-screen flex-col">
          {/* Header */}
          <div className="border-b border-border/50 p-6 space-y-4 animate-in fade-in duration-500">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <Crown className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ERP System
                </h1>
                <p className="text-xs text-muted-foreground">Business Management</p>
              </div>
            </div>

            {/* User Info */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-3 border border-border/50">
              <p className="text-xs font-semibold text-foreground truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
              {isSuperAdmin && <p className="text-xs text-amber-600 font-semibold mt-1">Superadmin</p>}
            </div>

            {/* Branch Selector - Only for non-admin users */}
            {!isAdminRoute && <BranchSelector />}
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 overflow-y-auto p-4">
            {currentMenuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start gap-3 transition-all duration-300 animate-in fade-in delay-${(index + 1) * 50}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-border/50 space-y-2 p-4 bg-gradient-to-t from-card/50 to-transparent">
            <ThemeToggle />
            <Button
              variant="outline"
              className="w-full justify-start gap-3 transition-all duration-300 hover:bg-destructive/10 hover:text-destructive bg-transparent"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm md:hidden animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
