'use client'

import { useState } from 'react'
import { PoolSettings } from '@/lib/services/settings'
import { updatePoolSettings } from '@/app/admin/actions'

interface SettingsFormProps {
  initialSettings: PoolSettings
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setMessage('')
    try {
      await updatePoolSettings(formData)
      setMessage('Configurações atualizadas com sucesso!')
    } catch (err: any) {
      setMessage('Erro ao atualizar: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6 bg-[#151A22] border border-[#1E2330] p-6 rounded-3xl overflow-hidden shadow-xl">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-sm font-black text-[#2bd9d0] uppercase tracking-widest border-b border-[#2bd9d0]/10 pb-2">
            Financeiro
          </h3>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Valor da Inscrição (R$)
            </label>
            <input 
              name="enrollment_fee"
              type="number"
              defaultValue={initialSettings.enrollment_fee}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Taxa do App (%)
            </label>
            <input 
              name="prize_app_tax"
              type="number"
              defaultValue={initialSettings.prize_app_tax * 100}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-black text-amber-500 uppercase tracking-widest border-b border-amber-500/10 pb-2">
            Pontuação
          </h3>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Placar Exato
            </label>
            <input 
              name="score_exact"
              type="number"
              defaultValue={initialSettings.score_exact}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" title="Acerto de vencedor ou empate sem placar exato">
              Acerto de Ganhador/Empate
            </label>
            <input 
              name="score_winner"
              type="number"
              defaultValue={initialSettings.score_winner}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-[#1E2330]">
        <h3 className="text-sm font-black text-slate-300 uppercase tracking-widest border-b border-[#1E2330] pb-2">
          Distribuição de Prêmios (%)
        </h3>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">1º Lugar</label>
            <input 
              name="prize_1st"
              type="number"
              defaultValue={initialSettings.prize_distribution['1st'] * 100}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">2º Lugar</label>
            <input 
              name="prize_2nd"
              type="number"
              defaultValue={initialSettings.prize_distribution['2nd'] * 100}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">3º Lugar</label>
            <input 
              name="prize_3rd"
              type="number"
              defaultValue={initialSettings.prize_distribution['3rd'] * 100}
              className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3 text-white focus:border-[#2bd9d0] focus:ring-1 focus:ring-[#2bd9d0] outline-none transition-all font-bold"
            />
          </div>
        </div>
      </div>

      <div className="pt-4">
        <button
          disabled={loading}
          className="w-full bg-[#2bd9d0] text-[#0B0E14] font-black uppercase tracking-widest py-4 rounded-2xl shadow-lg shadow-[#2bd9d0]/10 hover:shadow-[#2bd9d0]/20 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </button>
        {message && (
          <p className={`text-center mt-4 text-xs font-bold uppercase tracking-widest ${message.includes('Erro') ? 'text-red-500' : 'text-[#2bd9d0]'}`}>
            {message}
          </p>
        )}
      </div>
    </form>
  )
}
