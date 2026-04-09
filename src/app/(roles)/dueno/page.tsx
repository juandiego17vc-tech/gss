import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function DuenoPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-6">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white">Auditoría</h1>
        </div>
        <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
          Volver al Inicio
        </Link>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-white">Semáforo Operativo</h2>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
              <span className="text-sm text-slate-300">Pagos bloqueados (3)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              <span className="text-sm text-slate-300">Remitos sin precio (12)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-sm text-slate-300">Operación Limpia (45)</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}