'use client'

import { useState } from 'react'

interface AdminTabsProps {
  createGameNode: React.ReactNode
  pendingGamesNode: React.ReactNode
  finishedGamesNode: React.ReactNode
  participantsNode: React.ReactNode
  settingsNode: React.ReactNode
}

export function AdminTabs({ createGameNode, pendingGamesNode, finishedGamesNode, participantsNode, settingsNode }: AdminTabsProps) {
  const [activeTab, setActiveTab] = useState<'games' | 'results' | 'participants' | 'settings'>('results')

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button 
          onClick={() => setActiveTab('games')} 
          className={`p-4 rounded-2xl border text-left transition-all ${
             activeTab === 'games' 
               ? 'bg-[#2bd9d0]/10 border-[#2bd9d0] shadow-[0_0_15px_rgba(43,217,208,0.1)]' 
               : 'bg-[#151A22] border-[#1E2330] hover:border-slate-700'
          }`}
        >
          <h3 className={`font-bold flex items-center gap-2 ${activeTab === 'games' ? 'text-[#2bd9d0]' : 'text-slate-300'}`}>
             ⚽ Jogos
          </h3>
          <p className="text-xs text-slate-500 mt-1">Gerenciar partidas</p>
        </button>

        <button 
          onClick={() => setActiveTab('results')} 
          className={`p-4 rounded-2xl border text-left transition-all ${
             activeTab === 'results' 
               ? 'bg-[#2bd9d0]/10 border-[#2bd9d0] shadow-[0_0_15px_rgba(43,217,208,0.1)]' 
               : 'bg-[#151A22] border-[#1E2330] hover:border-slate-700'
          }`}
        >
          <h3 className={`font-bold flex items-center gap-2 ${activeTab === 'results' ? 'text-[#2bd9d0]' : 'text-slate-300'}`}>
             🏆 Resultados
          </h3>
          <p className="text-xs text-slate-500 mt-1">Processar placares</p>
        </button>

        <button 
          onClick={() => setActiveTab('participants')} 
          className={`p-4 rounded-2xl border text-left transition-all ${
             activeTab === 'participants' 
               ? 'bg-[#2bd9d0]/10 border-[#2bd9d0] shadow-[0_0_15px_rgba(43,217,208,0.1)]' 
               : 'bg-[#151A22] border-[#1E2330] hover:border-slate-700'
          }`}
        >
          <h3 className={`font-bold flex items-center gap-2 ${activeTab === 'participants' ? 'text-[#2bd9d0]' : 'text-slate-300'}`}>
             👥 Inscritos
          </h3>
          <p className="text-xs text-slate-500 mt-1">Pagamentos</p>
        </button>

        <button 
          onClick={() => setActiveTab('settings')} 
          className={`p-4 rounded-2xl border text-left transition-all ${
             activeTab === 'settings' 
               ? 'bg-[#2bd9d0]/10 border-[#2bd9d0] shadow-[0_0_15px_rgba(43,217,208,0.1)]' 
               : 'bg-[#151A22] border-[#1E2330] hover:border-slate-700'
          }`}
        >
          <h3 className={`font-bold flex items-center gap-2 ${activeTab === 'settings' ? 'text-[#2bd9d0]' : 'text-slate-300'}`}>
             ⚙️ Regras
          </h3>
          <p className="text-xs text-slate-500 mt-1">Configurar Bolão</p>
        </button>
      </div>

      <div className="pt-4 transition-all duration-300 ease-in-out">
        {activeTab === 'games' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">{createGameNode}</div>}
        
        {activeTab === 'results' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {pendingGamesNode}
            {finishedGamesNode}
          </div>
        )}
        
        {activeTab === 'participants' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">{participantsNode}</div>}

        {activeTab === 'settings' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">{settingsNode}</div>}
      </div>
    </div>
  )
}
