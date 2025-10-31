import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function getAdminClient() {
  const cookieStore = await cookies()

  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
      },
    },
  })

  return supabase
}

export async function getUserRole(userId: string) {
  const supabase = await getAdminClient()

  const { data } = await supabase
    .from("profiles")
    .select("role_id, is_superadmin, company_id, branch_id")
    .eq("id", userId)
    .single()

  return data
}

export async function getUserBranchData(userId: string) {
  const supabase = await getAdminClient()

  const { data: userProfile } = await supabase
    .from("profiles")
    .select("company_id, branch_id, is_superadmin")
    .eq("id", userId)
    .single()

  if (userProfile?.is_superadmin) {
    // Superadmin can see everything
    return { canSeeAll: true, companyId: null, branchId: null }
  }

  return {
    canSeeAll: false,
    companyId: userProfile?.company_id,
    branchId: userProfile?.branch_id,
  }
}
