'use client'

import { useActionState, useEffect, useState, useRef } from 'react'
import { createGame } from '@/app/(app)/admin/actions'

export function CreateGameForm() {
  const [state, formAction, isPending] = useActionState(createGame, { error: '', success: false })
  const [justSaved, setJustSaved] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) {
      setJustSaved(true)
      formRef.current?.reset()
      const t = setTimeout(() => setJustSaved(false), 2500)
      return () => clearTimeout(t)
    }
  }, [state.success])

  return (
    <form ref={formRef} action={formAction} className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
      <h2 className="text-xl font-bold mb-5 flex items-center gap-2 text-zinc-900">
        <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Criar Novo Jogo
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div>
           <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Time Casa</label>
           <input required type="text" name="team_home" className="w-full rounded-lg border-zinc-300 border p-2 text-sm focus:ring-emerald-500 font-semibold" placeholder="Ex: Brasil" />
        </div>
        <div>
           <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Time Visitante</label>
           <input required type="text" name="team_away" className="w-full rounded-lg border-zinc-300 border p-2 text-sm focus:ring-emerald-500 font-semibold" placeholder="Ex: Argentina" />
        </div>
        <div>
           <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Data e Hora</label>
           <input required type="datetime-local" name="match_date" className="w-full rounded-lg border-zinc-300 border p-2 text-sm focus:ring-emerald-500 font-semibold text-zinc-700" />
        </div>
        <div>
           <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Rodada</label>
           <input required type="number" name="round" className="w-full rounded-lg border-zinc-300 border p-2 text-sm focus:ring-emerald-500 font-semibold text-zinc-700" defaultValue="2" min="1" max="50" />
        </div>
      </div>

      <button disabled={isPending} className="w-full sm:w-auto px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
        {isPending ? 'Criando...' : justSaved ? 'Jogo Adicionado à Tabela!' : 'Cadastrar na Rodada'}
      </button>

      {state.error && <p className="text-red-500 text-xs font-bold mt-3 bg-red-50 p-3 rounded-md border border-red-100">{state.error}</p>}
    </form>
  )
}
