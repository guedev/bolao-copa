import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { updateProfile } from '@/app/auth/actions'
import { getSettings } from '@/lib/services/settings'
import { ProfilePaymentSection } from '@/components/ProfilePaymentSection'
import Link from 'next/link'

export default async function ProfilePage(props: { searchParams: Promise<{ error?: string, success?: string }> }) {
  const searchParams = await props.searchParams;
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('name, email, pix_key, has_paid')
    .eq('id', user.id)
    .single()

  const settings = await getSettings()
  const pixKey = process.env.NEXT_PUBLIC_PIX_KEY || ''

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col">
        <h1 className="text-3xl font-black tracking-tight text-white mb-2">Meu Perfil</h1>
        <p className="text-slate-400 text-sm font-medium">Gerencie suas informações e chave PIX para prêmios.</p>
      </div>

      <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-6 md:p-8 shadow-2xl">
        <form action={updateProfile} className="space-y-6">
          {searchParams?.error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-xs font-bold tracking-wide text-red-500 text-center animate-in fade-in slide-in-from-top-2">
              {searchParams.error}
            </div>
          )}
          
          {searchParams?.success && (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs font-bold tracking-wide text-emerald-400 text-center animate-in fade-in slide-in-from-top-2">
              {searchParams.success}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="email" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                E-Mail (Não alterável)
              </label>
              <input
                id="email"
                type="email"
                disabled
                value={profile?.email || user.email}
                className="mt-1 block w-full appearance-none rounded-xl border border-[#1E2330] bg-[#0B0E14] text-slate-500 px-4 py-3 sm:text-sm font-medium cursor-not-allowed"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="name" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                Nome Completo
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                defaultValue={profile?.name || ''}
                placeholder="Seu nome"
                className="mt-1 block w-full appearance-none rounded-xl border border-[#1E2330] bg-[#151A22] text-white px-4 py-3 placeholder-slate-600 shadow-sm focus:border-[#2bd9d0] focus:outline-none focus:ring-1 focus:ring-[#2bd9d0] sm:text-sm transition-all font-medium"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="pix_key" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                Chave PIX
              </label>
              <input
                id="pix_key"
                name="pix_key"
                type="text"
                defaultValue={profile?.pix_key || ''}
                placeholder="CPF, E-mail, Celular ou Chave Aleatória"
                className="mt-1 block w-full appearance-none rounded-xl border border-[#1E2330] bg-[#151A22] text-white px-4 py-3 placeholder-slate-600 shadow-sm focus:border-[#2bd9d0] focus:outline-none focus:ring-1 focus:ring-[#2bd9d0] sm:text-sm transition-all font-medium"
              />
              <p className="text-[10px] text-slate-500 px-1 pt-1 font-medium italic">
                * Necessária para o recebimento de prêmios se você for um dos vencedores.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 flex h-auto items-center justify-center rounded-xl bg-[#2bd9d0] px-4 py-3.5 text-sm font-black text-[#0B0E14] shadow-[0_4px_14px_0_rgba(43,217,208,0.3)] hover:shadow-[0_6px_20px_rgba(43,217,208,0.2)] hover:bg-[#2bd9d0]/90 focus:outline-none transition-all active:scale-[0.98] uppercase tracking-wider"
            >
              Salvar Alterações
            </button>
            <Link
              href="/dashboard"
              className="flex h-auto items-center justify-center rounded-xl bg-[#1E2330] px-8 py-3.5 text-sm font-bold text-slate-300 hover:text-white hover:bg-[#252b3b] transition-all uppercase tracking-wider text-center"
            >
              Voltar
            </Link>
          </div>
        </form>
      </div>

      <div className="rounded-3xl border border-[#1E2330] bg-[#151A22] p-6 shadow-xl space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white tracking-tight">Status da Participação</h3>
          <div className="flex items-center gap-3">
            <div className={`h-3 w-3 rounded-full ${profile?.has_paid ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]'}`}></div>
            <span className="text-sm font-bold text-slate-300">
              {profile?.has_paid ? 'Inscrição Confirmada' : 'Aguardando Pagamento da Taxa'}
            </span>
          </div>
          {!profile?.has_paid && (
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Sua participação nos prêmios só será válida após a confirmação do pagamento da taxa do bolão. 
              Clique no botão abaixo para ver os dados de pagamento.
            </p>
          )}
        </div>

        {!profile?.has_paid && (
          <ProfilePaymentSection 
            pixKey={pixKey} 
            enrollmentFee={settings.enrollment_fee} 
          />
        )}
      </div>
    </main>
  )
}

