'use client'

import { signout } from '@/app/auth/actions'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Header({ email, name, isAdmin }: { email: string, name?: string, isAdmin?: boolean }) {
  const pathname = usePathname()

  const tabs = [
    { name: 'Início', href: '/', icon: <svg className="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
    { name: 'Palpites', href: '/dashboard', icon: <svg className="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg> },
    { name: 'Ranking', href: '/ranking', icon: <svg className="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
  ]

  if (isAdmin) {
    tabs.push({ name: 'Admin', href: '/admin', icon: <svg className="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> })
  }

  return (
    <>
      <header className="fixed top-0 w-full z-40 bg-[#0B0E14]/90 backdrop-blur-md border-b border-[#1E2330]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
           <Link href="/" className="flex items-center gap-3 group transition-all">
             <div className="h-10 w-10 flex items-center justify-center overflow-hidden">
               <img 
                 src="/images/logo.png" 
                 alt="Bolão Copa 26" 
                 className="h-full w-full object-contain group-hover:scale-110 transition-transform"
               />
             </div>
             <span className="text-xl font-black tracking-tight text-white group-hover:text-[#2bd9d0] transition-colors">Bolão Copa 26</span>
           </Link>
           
           <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end">
               <Link href="/profile" className="text-sm font-bold text-slate-300 leading-none hover:text-[#2bd9d0] transition-colors">{name || email}</Link>
               {isAdmin && <span className="text-[10px] uppercase tracking-widest font-bold text-[#2bd9d0] mt-1">Admin Bolão</span>}
             </div>
             <form action={signout}>
               <button 
                 type="submit"
                 className="rounded-lg bg-[#1E2330] px-4 py-2 text-xs font-bold text-slate-400 hover:text-white hover:bg-red-900/50 hover:border-red-900 border border-transparent transition-all"
                >
                 Sair
               </button>
             </form>
           </div>
        </div>
      </header>
      
      <nav className="fixed bottom-0 w-full z-50 bg-[#151A22] border-t border-[#1E2330] pb-safe">
        <div className="mx-auto flex h-[72px] max-w-lg items-center justify-around px-2">
           {tabs.map(tab => {
             const isActive = pathname === tab.href || (tab.href !== '/' && tab.href !== '/dashboard' ? pathname?.startsWith(tab.href) : false) || (pathname === '/dashboard' && tab.href === '/dashboard');
             return (
               <Link key={tab.name} href={tab.href} className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 ${isActive ? 'text-[#2bd9d0] -translate-y-1' : 'text-slate-500 hover:text-slate-300'}`}>
                 {tab.icon}
                 <span className="text-[10px] font-bold tracking-wider uppercase mt-1">{tab.name}</span>
                 {isActive && <div className="absolute bottom-0 w-8 h-1 rounded-t-full bg-[#2bd9d0] shadow-[0_0_8px_rgba(43,217,208,0.8)]"></div>}
               </Link>
             )
           })}
        </div>
      </nav>
    </>
  )
}
