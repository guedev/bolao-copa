import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function HomePage() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase.from('profiles').select('name, is_admin').eq('id', user.id).single()

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
        {/* Bloco de Boas-Vindas */}
        <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-6 md:p-10 overflow-hidden relative shadow-2xl">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            Bem-vindo ao Bolão Copa 26!
          </h1>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base font-medium leading-relaxed">
            Olá, {profile?.name || user.email}! Aqui é o seu painel central. 
            Escolha uma das opções abaixo para começar.
          </p>
          
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <Link href="/dashboard" className="rounded-2xl border border-transparent bg-[#1E2330] p-5 shadow-sm transition-all hover:bg-[#252b3b] cursor-pointer group">
                <div className="h-10 w-10 bg-[#0B0E14] text-[#2bd9d0] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner text-xl">
                    ⚽
                </div>
                <h3 className="font-bold text-white tracking-tight">Dar Palpites</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Preencha seus palpites e comece a torcer!</p>
             </Link>
             
             <Link href="/ranking" className="rounded-2xl border border-transparent bg-[#1E2330] p-5 shadow-sm transition-all hover:bg-[#252b3b] cursor-pointer group">
                <div className="h-10 w-10 bg-[#0B0E14] text-amber-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner text-xl">
                    🏆
                </div>
                <h3 className="font-bold text-white tracking-tight">Ranking Geral</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Veja sua posição entre todos os competidores.</p>
             </Link>

             <Link href="/profile" className="rounded-2xl border border-transparent bg-[#1E2330] p-5 shadow-sm transition-all hover:bg-[#252b3b] cursor-pointer group">
                <div className="h-10 w-10 bg-[#0B0E14] text-blue-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner text-xl">
                    👤
                </div>
                <h3 className="font-bold text-white tracking-tight">Meu Perfil</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Gerencie seus dados e chave PIX.</p>
             </Link>
             
             <Link href="/rules" className="rounded-2xl border border-transparent bg-[#1E2330] p-5 shadow-sm transition-all hover:bg-[#252b3b] cursor-pointer group">
                <div className="h-10 w-10 bg-[#0B0E14] text-indigo-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner text-xl">
                    📜
                </div>
                <h3 className="font-bold text-white tracking-tight">Regras</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Relembre a pontuação e normas do bolão.</p>
             </Link>
          </div>
        </div>
    </main>
  )
}
