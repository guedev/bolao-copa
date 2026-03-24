import { createClient } from '@/lib/supabase/server'
import { signout } from '@/app/auth/actions'
import { redirect } from 'next/navigation'
import { getGames } from '@/lib/services/games'
import { getUserBets } from '@/lib/services/bets'
import { GameCard } from '@/components/GameCard'
import { PaymentModal } from '@/components/PaymentModal'
import { getSettings } from '@/lib/services/settings'

export default async function DashboardPage() {
  const supabase = await createClient()
  const settings = await getSettings()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase.from('profiles').select('has_paid').eq('id', user.id).single()

  const [games, userBets] = await Promise.all([
    getGames(),
    getUserBets(user.id)
  ])

  const userBetsMap = new Map(userBets.map((b) => [b.game_id, b]))

  const pixKey = process.env.NEXT_PUBLIC_PIX_KEY || ''

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {!profile?.has_paid && <PaymentModal pixKey={pixKey} enrollmentFee={settings.enrollment_fee} />}
        {/* Bloco de Listagem de Jogos */}
        <div className="space-y-8">
          <div className="flex flex-col">
            <h1 className="text-3xl font-black tracking-tight text-white mb-2">Dar Palpites</h1>
            <p className="text-slate-400 text-sm font-medium">Preencha seus palpites e comece a torcer!</p>
          </div>

          {games.length === 0 ? (
            <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-12 text-center shadow-xl">
              <p className="text-slate-500 font-medium">Nenhum jogo cadastrado no Bolão.</p>
            </div>
          ) : (
            Object.entries(
              games.reduce((acc, game) => {
                const round = game.round || 1
                if (!acc[round]) acc[round] = []
                acc[round].push(game)
                return acc
              }, {} as Record<number, typeof games>)
            ).map(([round, roundGames]) => (
              <div key={round} className="space-y-4">
                <h2 className="text-xl font-black tracking-tight text-white flex items-center gap-2 px-2">
                  <svg className="w-6 h-6 text-[#2bd9d0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {round}ª Rodada
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {roundGames.map((game) => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      userBet={userBetsMap.get(game.id)} 
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </main>
  )
}
