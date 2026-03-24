type ScorableBet = {
  bet_home: number;
  bet_away: number;
}

type FinishedGame = {
  score_home: number;
  score_away: number;
}

/**
 * Calcula os pontos de um palpite se baseando no resultado do jogo.
 * - Acertou placar exato → +2 pontos
 * - Acertou vencedor (ou empate) → +1 ponto
 * - Errou tudo → 0 pontos
 */
export function calculatePoints(bet: ScorableBet, game: FinishedGame): number {
  if (game.score_home === null || game.score_away === null) {
    return 0; // Prevenção contra processamento antecipado
  }

  // Acertou na mosca (Placar exato 100%)
  if (bet.bet_home === game.score_home && bet.bet_away === game.score_away) {
    return 2;
  }

  // Calcular qual a tendência/diferença de gols
  const betGoalDiff = bet.bet_home - bet.bet_away;
  const gameGoalDiff = game.score_home - game.score_away;

  // Analisa quantitativamente:
  // Math.sign() de > 0  = 1  (Time Casa venceu)
  // Math.sign() de == 0 = 0  (Empate)
  // Math.sign() de < 0  = -1 (Time Visitante venceu)
  if (Math.sign(betGoalDiff) === Math.sign(gameGoalDiff)) {
    return 1;
  }

  // Errou o desfecho 
  return 0;
}
