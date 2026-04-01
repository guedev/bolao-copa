'use client'

import { useState } from 'react'
import { PaymentModal } from './PaymentModal'

interface ProfilePaymentSectionProps {
  pixKey: string
  enrollmentFee: number
}

export function ProfilePaymentSection({ pixKey, enrollmentFee }: ProfilePaymentSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2bd9d0] to-[#1facba] px-6 py-4 text-sm font-black uppercase tracking-widest text-[#0B0E14] shadow-[0_8px_30px_rgb(43,217,208,0.2)] transition-all hover:scale-[1.02] hover:shadow-[0_12px_40px_rgb(43,217,208,0.3)] active:scale-[0.98]"
      >
        <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="relative flex items-center gap-2">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          Realizar Pagamento
        </span>
      </button>

      {isModalOpen && (
        <PaymentModal 
          pixKey={pixKey} 
          enrollmentFee={enrollmentFee} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  )
}
