import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/Header'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase.from('profiles').select('name, is_admin').eq('id', user.id).single()

  return (
    <div className="min-h-screen bg-[#0B0E14] pb-24 text-slate-100 font-sans selection:bg-[#2bd9d0] selection:text-slate-900">
      <Header email={user.email!} name={profile?.name} isAdmin={profile?.is_admin} />
      <div className="pt-16">
        {children}
      </div>
    </div>
  )
}
