'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export function PaymentModal({ pixKey, enrollmentFee, onClose }: { pixKey: string, enrollmentFee: number, onClose?: () => void }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pixKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-[#0B0E14]/80 backdrop-blur-md" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md rounded-[2.5rem] border border-[#1E2330] bg-[#151A22] p-8 shadow-[0_0_50px_rgba(43,217,208,0.15)] overflow-hidden animate-in zoom-in duration-300">
        
        {/* Close Button */}
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 h-10 w-10 rounded-full bg-[#1E2330] border border-[#2bd9d0]/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#2bd9d0]/10 transition-all z-10"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-[#2bd9d0] opacity-5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-40 w-40 rounded-full bg-amber-500 opacity-5 blur-3xl"></div>

        <div className="relative flex flex-col items-center text-center">
          <div className="h-16 w-16 mb-6 rounded-2xl bg-[#0B0E14] border border-[#1E2330] flex items-center justify-center text-3xl shadow-inner">
            💳
          </div>
          
          <h2 className="text-2xl font-black text-white tracking-tight mb-3">
             Pagamento Pendente
          </h2>
          
          <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8">
            Efetue o pagamento da taxa de <span className="text-white font-bold">R$ {enrollmentFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> para poder acessar seus palpites e concorrer aos prêmios do bolão.
          </p>

          <div className="w-full space-y-8">
            {/* QR Code Container */}
            <div className="mx-auto h-48 w-48 rounded-3xl bg-white p-4 shadow-xl border-4 border-[#1E2330]">
               <div className="relative h-full w-full overflow-hidden">
                <img 
                  src="/images/pixQR.png" 
                  alt="QR Code PIX" 
                  className="h-full w-full object-contain"
                />
               </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest text-left px-1">
                Chave PIX (Copia e Cola)
              </label>
              <div className="relative group">
                <div className="w-full bg-[#0B0E14] border border-[#1E2330] rounded-xl px-4 py-3.5 pr-12 text-[10px] text-slate-300 font-mono break-all leading-tight">
                  {pixKey}
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg bg-[#2bd9d0] flex items-center justify-center text-[#0B0E14] hover:bg-[#2bd9d0]/90 transition-all shadow-lg group-active:scale-95"
                  title="Copiar chave PIX"
                >
                  {copied ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  )}
                </button>
              </div>
              {copied && (
                <p className="text-[10px] text-[#2bd9d0] font-bold uppercase tracking-widest animate-pulse text-center pt-2">
                  Copiado para a área de transferência!
                </p>
              )}
            </div>

            {onClose ? (
              <button 
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-2xl border border-[#1E2330] bg-[#1E2330]/50 py-3.5 text-sm font-bold text-slate-300 transition-all hover:bg-[#1E2330] hover:text-white group active:scale-95"
              >
                Fechar
              </button>
            ) : (
              <Link 
                href="/"
                className="flex w-full items-center justify-center rounded-2xl border border-[#1E2330] bg-[#1E2330]/50 py-3.5 text-sm font-bold text-slate-300 transition-all hover:bg-[#1E2330] hover:text-white group active:scale-95"
              >
                <svg className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Voltar para o Início
              </Link>
            )}
          </div>

          <div className="mt-8 w-full pt-6 border-t border-[#1E2330]/50">
             <p className="text-xs text-slate-500 font-semibold italic">
               * Após o pagamento, nosso time verificará sua transação e liberará seu acesso em instantes.
             </p>
          </div>
        </div>
      </div>
    </div>
  )
}

