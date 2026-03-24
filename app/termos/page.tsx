import Link from 'next/link'

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-[#0B0E14] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2bd9d0]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto bg-[#151A22] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-[#1E2330] p-8 sm:p-12 z-10 relative">
        <h1 className="text-3xl font-black tracking-tight text-white mb-6">Termos de Uso</h1>
        <div className="prose prose-invert max-w-none text-slate-400 space-y-4">
          <p className="text-sm font-bold text-[#2bd9d0]">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
          
          <h3 className="text-lg font-bold text-white mt-8">1. Aceitação dos Termos</h3>
          <p className="font-medium leading-relaxed">
            Ao acessar e utilizar este sistema de Bolão, você atesta ter <strong className="text-white">no mínimo 18 anos de idade</strong> 
            e concorda em cumprir e ser regido por estes Termos de Uso integralmente. Se você não concorda com qualquer parte destes termos, não deve usar nossa plataforma.
          </p>
          
          <h3 className="text-lg font-bold text-white mt-8">2. Regras e Mecânica do Bolão</h3>
          <p className="font-medium leading-relaxed">
            Cada participante tem direito a realizar apenas <strong className="text-white">1 palpite por jogo</strong>. O sistema permite atualizações de palpite 
            até que o tempo regulamentar da partida se inicie (limitado sistemicamente no futuro). Os pontos são calculados com base 
            em acertos exatos do placar ou acertos parciais (vitória, empate ou derrota).
          </p>
          
          <h3 className="text-lg font-bold text-white mt-8">3. Uso de Dados e Privacidade</h3>
          <p className="font-medium leading-relaxed">
            Para o funcionamento do serviço, coletamos e armazenamos informações essenciais como o seu nome completo, 
            e-mail, data de nascimento e seus respectivos palpites. Seu nome será exibido publicamente na página de Ranking (Leaderboard) 
            disponível para todos os outros participantes da plataforma. Não vendemos suas informações para terceiros.
          </p>

          <h3 className="text-lg font-bold text-white mt-8">4. Alterações aos Termos</h3>
          <p className="font-medium leading-relaxed">
             Reservamo-nos o direito de modificar a mecânica de pontuação ou os Termos de Uso a qualquer momento, 
             sendo todos os usuários notificados sobre tais modificações através desta página ou pelo e-mail cadastrado.
          </p>
        </div>
        
        <div className="mt-12 pt-6 border-t border-[#1E2330] flex justify-center">
           <Link href="/register" className="inline-flex h-11 items-center justify-center rounded-xl border border-[#1E2330] bg-[#0B0E14] px-8 font-bold text-slate-300 shadow-inner hover:bg-[#1E2330] hover:text-white hover:border-[#2bd9d0]/50 transition-all uppercase tracking-wider text-sm">
              Voltar ao Cadastro
           </Link>
        </div>
      </div>
    </div>
  )
}
