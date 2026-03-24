import Link from 'next/link'
import { getSettings } from '@/lib/services/settings'

export default async function RulesPage() {
  const settings = await getSettings()
  
  // Exemplo dinâmico baseado em R$ 500,00 total
  const exampleTotal = 500
  const appTaxValue = exampleTotal * settings.prize_app_tax
  const netPrize = exampleTotal - appTaxValue
  const prize1st = netPrize * settings.prize_distribution['1st']
  const prize2nd = netPrize * settings.prize_distribution['2nd']
  const prize3rd = netPrize * settings.prize_distribution['3rd']

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header da Página */}
      <div className="flex flex-col">
        <h1 className="text-3xl font-black tracking-tight text-white mb-2">Regras do Bolão</h1>
        <p className="text-slate-400 text-sm font-medium leading-relaxed">
          Tudo o que você precisa saber para participar e ganhar!
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Seção: Como Participar */}
        <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-8 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-[#2bd9d0] opacity-5 blur-2xl group-hover:opacity-10 transition-opacity"></div>
          <div className="relative">
            <div className="h-12 w-12 bg-[#0B0E14] text-[#2bd9d0] rounded-xl flex items-center justify-center mb-6 text-2xl shadow-inner font-bold">
               ✅
            </div>
            <h2 className="text-xl font-black text-white mb-4">Como Participar</h2>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-slate-400 leading-relaxed font-medium">
                <span className="text-[#2bd9d0] mr-3 mt-1 text-lg">•</span>
                <span>O valor da inscrição é de <span className="text-white font-bold">R$ {settings.enrollment_fee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> por participante.</span>
              </li>
              <li className="flex items-start text-sm text-slate-400 leading-relaxed font-medium">
                <span className="text-[#2bd9d0] mr-3 mt-1 text-lg">•</span>
                <span>O acesso à área de palpites é liberado somente após o pagamento da taxa via PIX.</span>
              </li>
              <li className="flex items-start text-sm text-slate-400 leading-relaxed font-medium">
                <span className="text-[#2bd9d0] mr-3 mt-1 text-lg">•</span>
                <span>Sua chave PIX para recebimento do prêmio deve estar cadastrada corretamente no seu perfil.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Seção: Pontuação */}
        <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-8 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-amber-500 opacity-5 blur-2xl group-hover:opacity-10 transition-opacity"></div>
          <div className="relative">
            <div className="h-12 w-12 bg-[#0B0E14] text-amber-400 rounded-xl flex items-center justify-center mb-6 text-2xl shadow-inner font-bold">
               ⚽
            </div>
            <h2 className="text-xl font-black text-white mb-4">Critérios de Pontuação</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0E14] border border-[#1E2330]/50">
                <span className="text-sm font-bold text-white uppercase tracking-wider">Acerto Exato (Placar)</span>
                <span className="text-xl font-black text-[#2bd9d0]">{settings.score_exact} pts</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0E14] border border-[#1E2330]/50">
                <span className="text-sm font-bold text-white uppercase tracking-wider">Vencedor ou Empate</span>
                <span className="text-xl font-black text-amber-500">{settings.score_winner} pt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seção: Premiação */}
        <div className="md:col-span-2 rounded-3xl border border-[#1E2330] bg-[#151A22] p-8 shadow-xl relative overflow-hidden group">
          <div className="absolute bottom-0 right-0 -mr-16 -mb-16 h-64 w-64 rounded-full bg-blue-500 opacity-5 blur-3xl group-hover:opacity-10 transition-opacity"></div>
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="h-12 w-12 bg-[#0B0E14] text-blue-400 rounded-xl flex items-center justify-center mb-6 text-2xl shadow-inner font-bold">
                💰
              </div>
              <h2 className="text-xl font-black text-white mb-4">Divisão da Premiação</h2>
              <p className="text-sm text-slate-400 leading-relaxed font-medium mb-6">
                A arrecadação total passará por uma taxa de manutenção de <span className="text-white font-bold">{(settings.prize_app_tax * 100).toFixed(0)}%</span> (Taxa do App) antes do cálculo dos prêmios. O saldo restante será distribuído entre o pódio:
              </p>
              
              <div className="space-y-3">
                 <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0E14] border border-transparent hover:border-amber-400/30 transition-all cursor-default">
                    <span className="text-sm font-black text-white italic">1º LUGAR</span>
                    <span className="text-2xl font-black text-amber-400">{(settings.prize_distribution['1st'] * 100).toFixed(0)}%</span>
                 </div>
                 <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0E14] border border-transparent hover:border-slate-300/30 transition-all cursor-default">
                    <span className="text-sm font-black text-white italic">2º LUGAR</span>
                    <span className="text-2xl font-black text-slate-300">{(settings.prize_distribution['2nd'] * 100).toFixed(0)}%</span>
                 </div>
                 <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0E14] border border-transparent hover:border-amber-700/30 transition-all cursor-default">
                    <span className="text-sm font-black text-white italic">3º LUGAR</span>
                    <span className="text-2xl font-black text-amber-700">{(settings.prize_distribution['3rd'] * 100).toFixed(0)}%</span>
                 </div>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center p-8 rounded-3xl bg-[#0B0E14] border border-[#1E2330]/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2bd9d0]/30 to-transparent"></div>
                <div className="text-6xl mb-4">🏆</div>
                <p className="text-xs font-black text-[#2bd9d0] uppercase tracking-[0.3em] mb-2">Boa Sorte!</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center">Quanto mais participantes, maior o prêmio!</p>
                
                <div className="mt-6 w-full space-y-3 pt-6 border-t border-[#1E2330]">
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">Exemplo ({exampleTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} total):</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-medium text-slate-400 italic">
                      <span>Total Arrecadado</span>
                      <span className="text-white">{exampleTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-medium text-slate-400 italic">
                      <span>Taxa App ({(settings.prize_app_tax * 100).toFixed(0)}%)</span>
                      <span className="text-red-400">- {appTaxValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-[#2bd9d0] border-t border-[#1E2330] pt-2">
                      <span>Prêmio Líquido</span>
                      <span>{netPrize.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="space-y-1 pt-2">
                      <div className="flex justify-between text-[10px] font-medium text-slate-400">
                        <span>1º Lugar ({(settings.prize_distribution['1st'] * 100).toFixed(0)}%)</span>
                        <span className="text-amber-400">{prize1st.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-medium text-slate-400">
                        <span>2º Lugar ({(settings.prize_distribution['2nd'] * 100).toFixed(0)}%)</span>
                        <span className="text-slate-300">{prize2nd.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-medium text-slate-400">
                        <span>3º Lugar ({(settings.prize_distribution['3rd'] * 100).toFixed(0)}%)</span>
                        <span className="text-amber-700">{prize3rd.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-center pt-4">
        <Link 
          href="/"
          className="flex items-center px-8 py-4 rounded-2xl bg-[#1E2330] text-sm font-bold text-white transition-all hover:bg-[#2bd9d0] hover:text-[#0B0E14] shadow-lg group active:scale-95"
        >
          <svg className="mr-3 h-5 w-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar para o Início
        </Link>
      </div>
    </main>
  )
}
