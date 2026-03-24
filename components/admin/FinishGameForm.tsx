'use client'

import { useActionState, useEffect, useState } from 'react'
import { finishGame } from '@/app/(app)/admin/actions'
import { Game } from '@/lib/types'

export function FinishGameForm({ game }: { game: Game }) {
  const [state, formAction, isPending] = useActionState(finishGame, { error: '', success: false })
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    if (state.success) {
      setJustSaved(true)
      const t = setTimeout(() => setJustSaved(false), 2000)
      return () => clearTimeout(t)
    }
  }, [state.success])

  const dt = new Date(game.match_date)
  const isPast = dt < new Date()

  return (
    <form action={formAction} className="flex flex-col xl:flex-row items-start xl:items-center gap-4 bg-[#151A22] p-4 sm:p-5 border border-[#1E2330] rounded-3xl shadow-xl hover:border-slate-700 transition-colors">
      <input type="hidden" name="game_id" value={game.id} />
      
      <div className="flex-1 flex flex-col justify-center w-full">
         <span className="text-slate-400 text-xs font-semibold tracking-wider uppercase mb-1">{dt.toLocaleString('pt-BR')} (Rodada {game.round})</span>
         <div className="flex items-center gap-2 text-sm font-bold text-white">
             {game.team_home} 
             <span className="text-slate-500 font-semibold px-2">vs</span> 
             {game.team_away}
             {!isPast && <span className="ml-2 inline-block px-2 py-0.5 bg-[#2bd9d0]/10 text-[#2bd9d0] text-[10px] rounded-full uppercase tracking-widest font-bold">Em Breve</span>}
         </div>
      </div>

      <div className="flex items-center gap-3 w-full xl:w-auto">
         <div className="flex items-center gap-2 bg-[#0B0E14] p-2 rounded-xl border border-[#1E2330] shadow-inner">
             <input required type="number" name="score_home" min="0" max="99" placeholder="Casa" className="w-14 h-10 text-center text-lg font-black border-[#1E2330] bg-[#151A22] text-white rounded-md focus:ring-[#2bd9d0] focus:border-[#2bd9d0] outline-none" />
             <span className="text-slate-500 text-sm font-bold">x</span>
             <input required type="number" name="score_away" min="0" max="99" placeholder="Fora" className="w-14 h-10 text-center text-lg font-black border-[#1E2330] bg-[#151A22] text-white rounded-md focus:ring-[#2bd9d0] focus:border-[#2bd9d0] outline-none" />
         </div>

         <button 
           disabled={isPending} 
           className={`px-4 sm:px-6 py-2.5 h-auto md:h-[58px] text-xs sm:text-sm font-bold rounded-xl transition-all disabled:opacity-50 whitespace-nowrap ${
             justSaved 
               ? 'bg-[#2bd9d0] hover:bg-[#2bd9d0]/80 text-[#0B0E14] shadow-md' 
               : 'bg-[#2bd9d0]/10 text-[#2bd9d0] hover:bg-[#2bd9d0]/20'
           }`}
         >
           {isPending ? 'Mapeando apostas...' : justSaved ? 'Finalizado & Computado!' : 'Salvar Placar & Calcular'}
         </button>
      </div>

      {state.error && <span className="text-red-500 text-xs font-bold w-full xl:w-auto">{state.error}</span>}
    </form>
  )
}
