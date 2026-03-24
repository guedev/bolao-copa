import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getLeaderboard } from '@/lib/services/bets'
import { PaymentModal } from '@/components/PaymentModal'
import { getSettings } from '@/lib/services/settings'

export const dynamic = 'force-dynamic'

export default async function RankingPage() {
  const supabase = await createClient()
  const settings = await getSettings()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase.from('profiles').select('has_paid').eq('id', user.id).single()

  const leaderboard = await getLeaderboard()

  const pixKey = process.env.NEXT_PUBLIC_PIX_KEY || ''

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {!profile?.has_paid && <PaymentModal pixKey={pixKey} enrollmentFee={settings.enrollment_fee} />}
        <div className="mb-4">
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
            🏆 Ranking Geral
          </h1>
          <p className="text-slate-400 mt-2 font-medium">Acompanhe a sua posição e a de seus amigos no bolão.</p>
        </div>

        <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B0E14] border-b border-[#1E2330] text-[10px] uppercase tracking-widest text-slate-500 font-black">
                <th className="px-4 md:px-6 py-4 text-center w-12 md:w-16">Pos</th>
                <th className="px-4 md:px-6 py-4">Jogador</th>
                <th className="px-4 md:px-6 py-4 text-right w-20 md:w-24">Pontos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2330]/50">
              {leaderboard.map((player, index) => {
                const position = index + 1
                const isCurrentUser = player.user_id === user.id
                
                return (
                  <tr 
                    key={player.user_id} 
                    className={`transition-colors hover:bg-[#1E2330]/40 ${isCurrentUser ? 'bg-[#2bd9d0]/10 border-l-2 border-l-[#2bd9d0]' : 'border-l-2 border-l-transparent'}`}
                  >
                    <td className="px-4 md:px-6 py-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                        position === 1 ? 'bg-amber-500/20 text-yellow-400 shadow-[0_0_15px_rgba(251,191,36,0.3)]' :
                        position === 2 ? 'bg-slate-300/20 text-slate-300 shadow-[0_0_10px_rgba(203,213,225,0.2)]' :
                        position === 3 ? 'bg-orange-600/20 text-orange-400' :
                        'text-slate-500 bg-[#0B0E14] border border-[#1E2330]'
                      }`}>
                        {position}º
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#1E2330] border border-[#2a3040] flex items-center justify-center text-slate-400 font-bold shadow-inner flex-shrink-0">
                          {player.name ? player.name.substring(0, 2).toUpperCase() : '??'}
                        </div>
                        <div className="flex items-center">
                          <span className={`font-bold line-clamp-1 ${isCurrentUser ? 'text-[#2bd9d0]' : 'text-slate-200'}`}>
                            {player.name || 'Jogador Anônimo'}
                          </span>
                          {isCurrentUser && (
                            <span className="ml-2 text-[10px] bg-[#2bd9d0]/20 text-[#2bd9d0] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest shrink-0 hidden sm:inline-block">
                              Você
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-right">
                      <span className="text-xl md:text-2xl font-black text-white">{player.total_points}</span>
                      <span className="text-[10px] md:text-xs text-slate-500 ml-1 font-bold">pts</span>
                    </td>
                  </tr>
                )
              })}
              
              {leaderboard.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-slate-500 font-medium tracking-wide">
                    Nenhum jogador no ranking ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
  )
}
