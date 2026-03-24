export default function Loading() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh]">
      <div className="h-12 w-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin shadow-sm mb-6"></div>
      <p className="text-zinc-500 font-bold text-xs tracking-widest uppercase animate-pulse">Sincronizando Campeonatos...</p>
    </main>
  )
}
