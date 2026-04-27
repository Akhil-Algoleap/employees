import { useEffect, useState } from 'react'
import { EmployeeTable } from './components/EmployeeTable'
import { supabase } from './lib/supabase'
import type { Employee } from './types'
import { LogOut } from 'lucide-react'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchEmployees() {
      const { data } = await supabase
        .from('employees')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setEmployees(data)
      setLoading(false)
    }

    fetchEmployees()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3A7D44]"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-[#3A7D44]/10">
      {/* Header/Nav */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Algoleap Logo" className="h-10 w-auto" />
            <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden md:block"></div>
            <span className="font-bold text-xl tracking-tight text-slate-900 hidden md:block">
              Employee<span className="text-[#3A7D44]">Portal</span>
            </span>
          </div>
          
          <button className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors px-4 py-2 rounded-lg hover:bg-slate-100">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </nav>

      <main className="py-8">
        <EmployeeTable initialEmployees={employees} />
      </main>

      <footer className="py-12 border-t border-slate-200 mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm font-medium">© 2024 Algoleap Technologies. Access Control Management.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
