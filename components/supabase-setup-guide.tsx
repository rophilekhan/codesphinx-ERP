"use client"

export function SupabaseSetupGuide() {
  const projectUrl = "https://dnfmenhycwzkyfuwhhzo.supabase.co"

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Supabase Configuration</h1>
          <p className="text-slate-400">Complete the setup to get started with your ERP</p>
        </div>

        {/* Setup Steps */}
        <div className="space-y-4 mb-8">
          {/* Step 1 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-blue-500/30 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 text-sm font-semibold">
                1
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">Open Vars Section</h3>
                <p className="text-sm text-slate-400">Click the "Vars" button in the sidebar on the left</p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-blue-500/30 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 text-sm font-semibold">
                2
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">Add Environment Variables</h3>
                <div className="space-y-2 text-sm text-slate-400">
                  <p>Add the following variables:</p>
                  <div className="bg-slate-900/50 rounded p-2 font-mono text-xs text-slate-300 break-words">
                    <p className="mb-1">
                      <span className="text-green-400">NEXT_PUBLIC_SUPABASE_URL</span>
                    </p>
                    <p className="text-slate-400 ml-2">{projectUrl}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded p-2 font-mono text-xs text-slate-300 break-words">
                    <p className="mb-1">
                      <span className="text-green-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                    </p>
                    <p className="text-slate-400 ml-2">
                      eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRuZm1lbmh5Y3d6a3lmdXdoaHpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4OTQ5MjksImV4cCI6MjA3NzQ3MDkyOX0.KC5Nrcz7B2xMYv39fhn2VYkirbBpoEGurCWtaH08H2c
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-blue-500/30 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 text-sm font-semibold">
                3
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">Refresh Page</h3>
                <p className="text-sm text-slate-400">After adding the variables, refresh this page to continue</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-center">
          <p className="text-sm text-blue-300">
            These environment variables are required for Supabase authentication and database access.
          </p>
        </div>

        {/* Refresh Button */}
        <button
          onClick={() => window.location.reload()}
          className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
        >
          Refresh After Setup
        </button>
      </div>
    </div>
  )
}
