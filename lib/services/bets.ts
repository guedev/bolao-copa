import { createClient } from '@/lib/supabase/server'
import { type Bet } from '@/lib/types'

export async function getUserBets(userId: string): Promise<Bet[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('bets')
    .select('*')
    .eq('user_id', userId)

  if (error) {
    console.error('Error fetching user bets:', error)
    return []
  }

  return data as Bet[]
}

export async function placeOrUpdateBet(gameId: string, betHome: number, betAway: number) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('User not authenticated')
  }

  const { data, error } = await supabase
    .from('bets')
    .upsert({
      user_id: user.id,
      game_id: gameId,
      bet_home: betHome,
      bet_away: betAway,
    }, {
      onConflict: 'user_id,game_id'
    })
    .select()
    .single()

  if (error) {
    console.error('Error placing bet:', error)
    throw new Error(error.message)
  }

  return data as Bet
}

export async function getLeaderboard(): Promise<{ user_id: string; total_points: number; name: string | null; email: string }[]> {
  const supabase = await createClient()

  // Buscamos as apostas e os perfis públicos
  const [betsResponse, profilesResponse] = await Promise.all([
    supabase.from('bets').select('user_id, points'),
    supabase.from('profiles').select('id, name, email')
  ])

  if (betsResponse.error || profilesResponse.error) {
    console.error('Error fetching leaderboard data')
    return []
  }

  const profilesMap = new Map(profilesResponse.data.map((p) => [p.id, p]))
  const scores: Record<string, number> = {}

  // Inicializa todos com zero para não sumir do mapa
  for (const profile of profilesResponse.data) {
    scores[profile.id] = 0
  }

  // Soma os pontos
  for (const bet of betsResponse.data) {
    if (bet.points != null && scores[bet.user_id] !== undefined) {
      scores[bet.user_id] += bet.points
    }
  }

  return Object.entries(scores)
    .map(([user_id, total_points]) => {
      const profile = profilesMap.get(user_id)
      return { 
        user_id, 
        total_points,
        name: profile?.name || null,
        email: profile?.email || 'Unknown'
      }
    })
    .sort((a, b) => b.total_points - a.total_points)
}
