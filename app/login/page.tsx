import { login } from '@/app/auth/actions'
import Link from 'next/link'

export default async function LoginPage(props: { searchParams: Promise<{ error?: string, success?: string }> }) {
  const searchParams = await props.searchParams;

  return (
    <div className="flex min-h-screen w-full bg-[#0B0E14] overflow-hidden">
      
      {/* Coluna esquerda: Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 relative z-10">
        
        <div className="absolute top-8 left-8 sm:top-12 sm:left-12 flex space-x-2 text-[10px] font-black tracking-widest uppercase">
          <Link href="/register" className="text-slate-500 hover:text-white transition-colors">CRIAR-CONTA</Link>
          <span className="text-slate-700">/</span>
          <span className="text-[#2bd9d0]">LOGIN</span>
        </div>

        <div className="w-full max-w-sm flex flex-col">
          <div className="mb-10">
            <img 
              src="/images/logo.png" 
              alt="Bolão Copa 26" 
              className="h-12 w-auto mb-6"
            />
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">Entrar Agora</h1>
            <p className="text-sm text-slate-400 font-medium">Insira suas credenciais para acessar seu painel</p>
          </div>

          <form action={login} className="flex flex-col space-y-5">
            {searchParams?.error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-xs font-bold tracking-wide text-red-500 text-center animate-in fade-in slide-in-from-top-2">
                 {searchParams.error}
              </div>
            )}

            {/* @ts-ignore */}
            {searchParams?.success && (
              <div className="rounded-xl border border-[#2bd9d0]/20 bg-[#2bd9d0]/10 p-4 text-xs font-bold tracking-wide text-[#2bd9d0] text-center animate-in fade-in slide-in-from-top-2">
                 {searchParams.success}
              </div>
            )}
            
            <div className="space-y-1">
              <label htmlFor="email" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                E-Mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="campeao@email.com"
                autoComplete="email"
                required
                className="mt-1 block w-full appearance-none rounded-xl border border-[#1E2330] bg-[#151A22] text-white px-4 py-3 placeholder-slate-600 shadow-sm focus:border-[#2bd9d0] focus:outline-none focus:ring-1 focus:ring-[#2bd9d0] sm:text-sm transition-all font-medium"
              />
            </div>
            
            <div className="space-y-1">
              <label htmlFor="password" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="mt-1 block w-full appearance-none rounded-xl border border-[#1E2330] bg-[#151A22] text-white px-4 py-3 placeholder-slate-600 shadow-sm focus:border-[#2bd9d0] focus:outline-none focus:ring-1 focus:ring-[#2bd9d0] sm:text-sm transition-all font-medium"
              />
            </div>
            
            <button
              type="submit"
              className="mt-6 flex h-auto w-full items-center justify-center rounded-xl bg-[#2bd9d0] px-4 py-3.5 text-sm font-black text-[#0B0E14] shadow-[0_4px_14px_0_rgba(43,217,208,0.3)] hover:shadow-[0_6px_20px_rgba(43,217,208,0.2)] hover:bg-[#2bd9d0]/90 focus:outline-none transition-all active:scale-[0.98] uppercase tracking-wider"
            >
              Entrar no Bolão
            </button>
            
            <p className="text-center text-xs font-semibold tracking-wide text-slate-500 pt-6">
              Ainda não tem experiência?{' '}
              <Link href="/register" className="text-[#2bd9d0] hover:text-white transition-colors underline decoration-[#2bd9d0]/30 underline-offset-4">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Coluna Direita: Imagem */}
      <div className="hidden lg:flex w-1/2 p-4 sm:p-6 lg:p-8">
         <div className="relative flex-1 rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(43,217,208,0.1)] border border-[#1E2330]">
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-transparent to-transparent z-10 opacity-80" />
            <img 
               src="/images/image-login.png" 
               alt="World Cup Vibes" 
               className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute bottom-12 left-12 z-20">
               <h2 className="text-4xl font-black text-white tracking-tighter mb-2">Bolão<br/>Copa 26</h2>
               <p className="text-[#2bd9d0] font-bold tracking-widest uppercase text-xs">A Glória Eterna Aguarda</p>
            </div>
         </div>
      </div>

    </div>
  )
}
