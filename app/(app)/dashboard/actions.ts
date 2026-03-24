'use server'

import { revalidatePath } from 'next/cache'
import { placeOrUpdateBet } from '@/lib/services/bets'
import { getGameById } from '@/lib/services/games'

type State = {
  error: string;
  success: boolean;
}

export async function submitBet(prevState: State, formData: FormData): Promise<State> {
  const gameId = formData.get('game_id') as string
  const betHomeStr = formData.get('bet_home') as string
  const betAwayStr = formData.get('bet_away') as string

  if (!gameId || !betHomeStr || !betAwayStr) {
    return { error: 'Valores inválidos', success: false }
  }

  const betHome = parseInt(betHomeStr, 10)
  const betAway = parseInt(betAwayStr, 10)

  if (isNaN(betHome) || isNaN(betAway) || betHome < 0 || betAway < 0) {
    return { error: 'Placar inválido', success: false }
  }

  const game = await getGameById(gameId)
  if (!game) {
     return { error: 'Jogo não encontrado', success: false }
  }

  if (new Date() >= new Date(game.match_date)) {
     return { error: 'Apostas encerradas.', success: false }
  }

  try {
    await placeOrUpdateBet(gameId, betHome, betAway)
    revalidatePath('/dashboard')
    return { error: '', success: true }
  } catch (error: any) {
    return { error: error.message || 'Erro ao salvar', success: false }
  }
}
