'use client'

import { useActionState, useEffect, useState } from 'react'
import { submitBet } from '@/app/(app)/dashboard/actions'

export function BetForm({ 
  gameId, 
  isLocked, 
  initialHome, 
  initialAway 
}: { 
  gameId: string, 
  isLocked: boolean, 
  initialHome?: number | null, 
  initialAway?: number | null 
}) {
  const [state, formAction, isPending] = useActionState(submitBet, { error: '', success: false })
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    if (state.success) {
      setJustSaved(true)
      const t = setTimeout(() => setJustSaved(false), 2500)
      return () => clearTimeout(t)
    }
  }, [state.success])

  const hasBet = initialHome != null && initialAway != null

  return (
    <form action={formAction} className="flex flex-col items-center">
      <input type="hidden" name="game_id" value={gameId} />
      
      <div className="flex items-center gap-2">
        <input 
          type="number" 
          name="bet_home" 
          defaultValue={initialHome ?? ''} 
          disabled={isLocked || isPending}
          min="0"
          max="99"
          required
          placeholder="-"
          className="w-11 h-11 text-center text-xl font-bold rounded-lg border-none bg-[#1E2330] text-slate-200 placeholder-slate-600 focus:bg-[#252b3b] focus:ring-1 focus:ring-[#2bd9d0] disabled:opacity-50 transition-all outline-none"
        />
        <span className="text-slate-600 text-sm font-bold mx-0.5">x</span>
        <input 
          type="number" 
          name="bet_away" 
          defaultValue={initialAway ?? ''} 
          disabled={isLocked || isPending}
          min="0"
          max="99"
          required
          placeholder="-"
          className="w-11 h-11 text-center text-xl font-bold rounded-lg border-none bg-[#1E2330] text-slate-200 placeholder-slate-600 focus:bg-[#252b3b] focus:ring-1 focus:ring-[#2bd9d0] disabled:opacity-50 transition-all outline-none"
        />
      </div>

      {!isLocked && (
        <button 
           type="submit" 
           disabled={isPending}
           className={`mt-4 w-[110px] text-xs font-bold px-3 py-2 rounded-lg transition-all disabled:opacity-50 ${
             justSaved 
               ? 'bg-emerald-500 text-slate-950' 
               : hasBet 
                 ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                 : 'bg-[#2bd9d0] hover:bg-[#20b8b0] text-slate-950 neon-shadow'
           }`}
        >
          {isPending ? '...' : justSaved ? 'Salvo!' : hasBet ? 'Atualizar Palpite' : 'Salvar Palpite'}
        </button>
      )}

      {state.error && <p className="text-red-400 text-[10px] sm:text-xs mt-2 font-medium bg-red-950/40 px-2 py-1 rounded border border-red-900/50">{state.error}</p>}
    </form>
  )
}
