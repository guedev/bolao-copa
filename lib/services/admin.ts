import { supabaseAdmin } from '../supabase/admin'
import { calculatePoints } from '../utils/scoring'

/**
 * Função Administrativa para injetar resultados e recalcular massivamente todos os jogadores
 * do bolo. Padrão desenhado para uso via Server Actions ocultas (Backoffice admin)
 */
export async function processFinishedGame(gameId: string, scoreHome: number, scoreAway: number) {
  
  // 1. Atualizar o placar na tabela Game para FINISHED
  const { error: gameError } = await supabaseAdmin
    .from('games')
    .update({ 
      score_home: scoreHome, 
      score_away: scoreAway,
      status: 'FINISHED' 
    })
    .eq('id', gameId)

  if (gameError) {
    throw new Error(`Erro ao finalizar partida ${gameId}: ${gameError.message}`)
  }

  // 2. Extrair da base de dados todos os Palpites vinculados a essa partida
  const { data: bets, error: betsError } = await supabaseAdmin
    .from('bets')
    .select('*')
    .eq('game_id', gameId)

  if (betsError) {
    throw new Error(`Erro ao interceptar apostadores: ${betsError.message}`)
  }

  // 3. Atravessar a matriz de dados efetuando o Scoring de Palpites Válidos
  if (bets && bets.length > 0) {
    const gameResult = { score_home: scoreHome, score_away: scoreAway }
    
    // Calcula pontos do User mapeando logicamente os valores absolutos do placar
    const validBetsToUpdate = bets.map(bet => ({
      ...bet,
      points: calculatePoints(
        { bet_home: bet.bet_home, bet_away: bet.bet_away },
        gameResult
      )
    }))

    // 4. Efetuar salvar de tudo via técnica Bulk / Upsert
    const { error: updateError } = await supabaseAdmin
      .from('bets')
      .upsert(validBetsToUpdate, { onConflict: 'id' })

    if (updateError) {
       throw new Error(`Falha fatal no fechamento computacional de pagamentos: ${updateError.message}`)
    }
    
    return { success: true, processedBets: validBetsToUpdate.length }
  }

  // Nenhum palpite fora achado nesse momento para reprocessar
  return { success: true, processedBets: 0 }
}
