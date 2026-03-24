import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getGames } from '@/lib/services/games'
import { CreateGameForm } from '@/components/admin/CreateGameForm'
import { FinishGameForm } from '@/components/admin/FinishGameForm'
import { ParticipantPaymentList } from '@/components/admin/ParticipantPaymentList'
import { AdminTabs } from '@/components/admin/AdminTabs'
import { getSettings } from '@/lib/services/settings'
import { SettingsForm } from '@/components/admin/SettingsForm'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('name, is_admin').eq('id', user.id).single()

  if (!profile?.is_admin) {
    redirect('/dashboard') // Barreira RLS Server-side garantindo acesso apenas do administrador
  }

  const allGames = await getGames()
  
  // Exibe apenas a fila de jogos que ainda não foram finalizados (status != FINISHED)
  const activeGames = allGames.filter(g => g.status !== 'FINISHED')
  const finishedGames = allGames.filter(g => g.status === 'FINISHED')

  const { data: participants } = await supabase.from('profiles').select('*').order('name')
  const settings = await getSettings()

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <div className="mb-2 border-b border-[#1E2330] pb-6">
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
            🔧 Painel de Controle
          </h1>
          <p className="text-slate-400 mt-2 font-medium">Área reservada. Crie rodadas ou engatilhe o resultado de fechamento para processar milhares de apostas ao mesmo tempo.</p>
        </div>

        {/* Controle via Abas Dinâmicas */}
        <AdminTabs 
          createGameNode={
            <section>
              <CreateGameForm />
            </section>
          }
          pendingGamesNode={
            <section className="space-y-4 pt-2">
               <div className="flex items-center justify-between">
                 <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Jogos Pendentes de Resultado
                 </h2>
                 <span className="bg-[#1E2330] text-[#2bd9d0] border border-[#2bd9d0]/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{activeGames.length} Fila</span>
               </div>
               
               {activeGames.length === 0 ? (
                 <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-12 text-center shadow-lg">
                    <p className="text-slate-300 font-bold mb-2">Excelente! Todos os jogos foram preenchidos.</p>
                    <p className="text-slate-500 text-sm font-semibold">Não há cálculos matemáticos pendentes na fila.</p>
                 </div>
               ) : (
                 <div className="flex flex-col gap-3">
                   {activeGames.map(game => (
                      <FinishGameForm key={game.id} game={game} />
                   ))}
                 </div>
               )}
            </section>
          }
          finishedGamesNode={
            finishedGames.length > 0 ? (
              <section className="pt-6 border-t border-[#1E2330] opacity-75 hover:opacity-100 transition-opacity">
                <h3 className="text-lg font-black text-slate-500 tracking-tight mb-4">Histórico de Fechados </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {finishedGames.map(game => (
                     <div key={game.id} className="bg-[#151A22] border border-[#1E2330] p-4 rounded-xl flex items-center justify-between text-xs font-bold text-slate-400 shadow-sm">
                       <span className="text-slate-300 tracking-wide">{game.team_home} <span className="text-slate-600 px-1 font-black">X</span> {game.team_away}</span>
                       <span className="bg-[#1E2330] text-[#2bd9d0] px-2 py-1 rounded border border-[#2a3040] shadow-inner">{game.score_home} - {game.score_away}</span>
                     </div>
                  ))}
                </div>
              </section>
            ) : null
          }
          participantsNode={
            <section>
              <ParticipantPaymentList participants={participants || []} />
            </section>
          }
          settingsNode={
            <section>
              <SettingsForm initialSettings={settings} />
            </section>
          }
        />

      </main>
  )
}
