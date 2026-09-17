"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { SupabaseSetupGuide } from "@/components/supabase-setup-guide"

export default function Home() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const supabase = createClient()

        if (!supabase) {
          setError("SETUP_REQUIRED")
          setLoading(false)
          return
        }

        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (user) {
          router.push("/dashboard")
        } else {
          router.push("/auth/login")
        }
      } catch (err) {
        console.error("[v0] Auth check error:", err)
        setError("AUTH_CHECK_FAILED")
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (error === "SETUP_REQUIRED") {
    return <SupabaseSetupGuide />
  }

  if (loading && !error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-slate-300">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="text-center max-w-md">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 mb-4">
            <h2 className="text-red-400 font-semibold mb-2">Error</h2>
            <p className="text-slate-300 text-sm">Failed to initialize the application. Please try again.</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return null
}
