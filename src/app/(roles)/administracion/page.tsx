import { Calculator } from "lucide-react";
import Link from "next/link";

export default function AdministracionPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-6">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
            <Calculator className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white">Finanzas y Administración</h1>
        </div>
        <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
          Volver al Inicio
        </Link>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
            <h2 className="text-lg font-semibold text-red-100 mb-2">Reclamos y Notas de Crédito Pendientes</h2>
            <p className="text-red-200/60 text-sm">Órdenes de pago bloqueadas por falta de documentación.</p>
          </div>
        </div>
      </main>
    </div>
  );
}