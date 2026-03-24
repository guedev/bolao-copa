'use client'

import { useActionState, useEffect, useState } from 'react'
import { togglePayment } from '@/app/(app)/admin/actions'
import { Profile } from '@/lib/types'

function ParticipantItem({ participant }: { participant: Profile }) {
  const [state, formAction, isPending] = useActionState(togglePayment, { error: '', success: false })
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    if (state.success) {
      setJustSaved(true)
      const t = setTimeout(() => setJustSaved(false), 2000)
      return () => clearTimeout(t)
    }
  }, [state.success])

  const newStatus = !participant.has_paid

  return (
    <div className={`flex items-center justify-between p-4 border rounded-2xl transition-all shadow-sm ${participant.has_paid ? 'bg-[#151A22] border-[#2bd9d0]/30' : 'bg-[#151A22] border-[#1E2330]'}`}>
      <div className="flex flex-col">
        <span className="text-white font-bold">{participant.name || participant.email}</span>
        <span className="text-slate-400 text-xs mt-1">{participant.email}</span>
      </div>
      
      <form action={formAction} className="flex items-center gap-3">
        <input type="hidden" name="user_id" value={participant.id} />
        <input type="hidden" name="has_paid" value={String(newStatus)} />
        
        {state.error && <span className="text-red-500 text-xs font-bold">{state.error}</span>}
        
        <button 
          disabled={isPending}
          className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all disabled:opacity-50 whitespace-nowrap ${
             participant.has_paid 
               ? 'bg-[#2bd9d0]/10 text-[#2bd9d0] hover:bg-[#2bd9d0]/20' 
               : 'bg-transparent border border-slate-700 text-slate-400 hover:text-white hover:border-[#2bd9d0]'
          }`}
        >
          {isPending ? '⏳' : participant.has_paid ? '✓ Pago' : 'Marcar como Pago'}
        </button>
      </form>
    </div>
  )
}

export function ParticipantPaymentList({ participants }: { participants: Profile[] }) {
  const paidCount = participants.filter(p => p.has_paid).length
  
  return (
    <div className="space-y-4 pt-2">
       <div className="flex items-center justify-between mb-6">
         <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Participantes & Pagamentos
         </h2>
         <span className="bg-[#1E2330] text-white px-3 py-1 border border-slate-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
           {paidCount} / {participants.length} Pagos
         </span>
       </div>
       
       {participants.length === 0 ? (
         <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-8 text-center shadow-lg">
            <p className="text-slate-400 text-sm font-semibold">Nenhum participante encontrado.</p>
         </div>
       ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {participants.map(p => (
              <ParticipantItem key={p.id} participant={p} />
           ))}
         </div>
       )}
    </div>
  )
}
