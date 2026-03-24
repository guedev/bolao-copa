import { type Game, type Bet } from '@/lib/types'
import { BetForm } from './BetForm'

export function getFlagUrl(countryName: string): string | null {
  const map: Record<string, string> = {
    'México': 'mx', 'África do Sul': 'za', 'República da Coreia': 'kr',
    'Canadá': 'ca', 'Estados Unidos': 'us', 'Paraguai': 'py',
    'Catar': 'qa', 'Suíça': 'ch', 'Brasil': 'br', 'Marrocos': 'ma',
    'Haiti': 'ht', 'Escócia': 'gb-sct', 'Austrália': 'au',
    'Alemanha': 'de', 'Curaçau': 'cw', 'Costa do Marfim': 'ci',
    'Equador': 'ec', 'Holanda': 'nl', 'Japão': 'jp', 'Tunísia': 'tn',
    'Espanha': 'es', 'Cabo Verde': 'cv', 'Arábia Saudita': 'sa',
    'Uruguai': 'uy', 'Bélgica': 'be', 'Egito': 'eg', 'Irã': 'ir',
    'Nova Zelândia': 'nz', 'Áustria': 'at', 'Jordânia': 'jo',
    'França': 'fr', 'Senegal': 'sn', 'Noruega': 'no', 'Argentina': 'ar',
    'Argélia': 'dz', 'Portugal': 'pt', 'Inglaterra': 'gb-eng',
    'Croácia': 'hr', 'Gana': 'gh', 'Panamá': 'pa',
    'Uzbequistão': 'uz', 'Colômbia': 'co'
  }

  const code = map[countryName]
  if (code) {
    return `https://flagcdn.com/w40/${code}.png`
  }
  return null
}

export function GameCard({ game, userBet }: { game: Game; userBet?: Bet }) {
  const isFinished = game.status === 'FINISHED'
  
  const matchDateObj = new Date(game.match_date)
  const isLocked = new Date() >= matchDateObj || isFinished
  
  const matchDate = matchDateObj.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

  const homeFlag = getFlagUrl(game.team_home)
  const awayFlag = getFlagUrl(game.team_away)

  return (
    <div className="flex flex-col rounded-2xl border border-[#1E2330] bg-[#151A22] p-5 transition-all relative overflow-hidden">
      
      {/* Etiqueta de placar real se o jogo já finalizou */}
      {isFinished && (
        <div className="absolute top-0 left-0 w-full bg-[#1E2330] text-slate-300 text-center text-[10px] py-1 font-bold tracking-widest uppercase border-b border-[#2a3040]">
           Placar Final: {game.score_home} x {game.score_away}
        </div>
      )}

      <div className={`flex items-center justify-between mb-5 ${isFinished ? 'mt-4' : ''}`}>
        <span className="text-[11px] font-semibold text-slate-400 capitalize flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {matchDate}
        </span>
        <span className={`flex items-center gap-1.5 text-[10px] font-semibold ${
          isFinished 
             ? 'text-slate-500' 
             : isLocked
               ? 'text-slate-500'
               : 'text-[#2bd9d0]'
        }`}>
          {isLocked ? (
             <>
               <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
               </svg>
               Bloqueado
             </>
          ) : (
             'Aberto'
          )}
        </span>
      </div>

      <div className="flex items-center justify-between gap-1 overflow-visible">
        {/* Time da casa */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-[#1E2330] bg-[#1E2330] flex items-center justify-center mb-3 overflow-hidden flex-shrink-0">
            {homeFlag ? (
              <img src={homeFlag} alt={game.team_home} className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm sm:text-lg font-bold text-slate-400">{game.team_home.substring(0,3).toUpperCase()}</span>
            )}
          </div>
          <span className="font-bold text-slate-200 line-clamp-2 text-xs sm:text-sm leading-tight max-w-[80px]" title={game.team_home}>{game.team_home}</span>
        </div>

        {/* Input Form do Palpite */}
        <div className="flex flex-col items-center justify-center px-1 shrink-0 min-w-max">
           {isFinished ? (
              <div className="flex flex-col items-center">
                 {userBet ? (
                   <div className="flex items-center space-x-2 text-lg sm:text-xl font-black text-slate-300">
                     <span className="bg-[#1E2330] w-10 h-10 flex items-center justify-center rounded-lg">{userBet.bet_home}</span>
                     <span className="text-slate-600">x</span>
                     <span className="bg-[#1E2330] w-10 h-10 flex items-center justify-center rounded-lg">{userBet.bet_away}</span>
                   </div>
                 ) : (
                   <span className="text-[11px] text-slate-500 font-semibold px-2 py-1 bg-[#1E2330] rounded-md">Sem Palpite</span>
                 )}
                 <span className="text-[10px] text-slate-500 mt-2 font-semibold">Seu Palpite</span>
              </div>
           ) : (
             <BetForm 
               gameId={game.id} 
               isLocked={isLocked} 
               initialHome={userBet?.bet_home} 
               initialAway={userBet?.bet_away} 
             />
           )}
        </div>

        {/* Time visitante */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-[#1E2330] bg-[#1E2330] flex items-center justify-center mb-3 overflow-hidden flex-shrink-0">
            {awayFlag ? (
              <img src={awayFlag} alt={game.team_away} className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm sm:text-lg font-bold text-slate-400">{game.team_away.substring(0,3).toUpperCase()}</span>
            )}
          </div>
          <span className="font-bold text-slate-200 line-clamp-2 text-xs sm:text-sm leading-tight max-w-[80px]" title={game.team_away}>{game.team_away}</span>
        </div>
      </div>
    </div>
  )
}
