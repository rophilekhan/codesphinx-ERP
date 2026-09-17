import { createClient } from "@/lib/supabase/server"

export const adminQueries = {
  // User management
  async getAllUsers() {
    const supabase = await createClient()
    return supabase.from("profiles").select("*").order("created_at", { ascending: false })
  },

  async updateUserRole(userId: string, roleId: string) {
    const supabase = await createClient()
    return supabase.from("profiles").update({ role_id: roleId }).eq("id", userId)
  },

  async updateUserStatus(userId: string, isActive: boolean) {
    const supabase = await createClient()
    return supabase.from("profiles").update({ is_active: isActive }).eq("id", userId)
  },

  // Company management
  async getAllCompanies() {
    const supabase = await createClient()
    return supabase
      .from("companies")
      .select(`
        *,
        branches:branches(count)
      `)
      .order("created_at", { ascending: false })
  },

  async createCompany(data: any) {
    const supabase = await createClient()
    return supabase.from("companies").insert([data])
  },

  async updateCompany(id: string, data: any) {
    const supabase = await createClient()
    return supabase.from("companies").update(data).eq("id", id)
  },

  // Branch management
  async getAllBranches() {
    const supabase = await createClient()
    return supabase
      .from("branches")
      .select(`
        *,
        companies(company_name)
      `)
      .order("created_at", { ascending: false })
  },

  async createBranch(data: any) {
    const supabase = await createClient()
    return supabase.from("branches").insert([data])
  },

  async updateBranch(id: string, data: any) {
    const supabase = await createClient()
    return supabase.from("branches").update(data).eq("id", id)
  },

  // Reports
  async getSystemStats() {
    const supabase = await createClient()

    const [users, companies, branches, employees] = await Promise.all([
      supabase.from("profiles").select("id", { count: "exact" }),
      supabase.from("companies").select("id", { count: "exact" }),
      supabase.from("branches").select("id", { count: "exact" }),
      supabase.from("employees").select("id", { count: "exact" }),
    ])

    return {
      totalUsers: users.count,
      totalCompanies: companies.count,
      totalBranches: branches.count,
      totalEmployees: employees.count,
    }
  },
}
