'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-zinc-900 mb-2">Ops! Algo deu errado</h2>
        <p className="text-zinc-500 text-sm mb-6">Encontramos uma instabilidade de rede ou código ao processar essa página. Tente recarregar.</p>
        <button
          onClick={() => reset()}
          className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Tentar Novamente
        </button>
      </div>
    </div>
  )
}
