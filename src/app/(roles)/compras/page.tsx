import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function ComprasPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-6">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white">Abastecimiento</h1>
        </div>
        <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
          Volver al Inicio
        </Link>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h2 className="text-lg font-semibold text-white mb-2">Órdenes de Compra Activas</h2>
            <p className="text-slate-400 text-sm">Gestiona pedidos pendientes a proveedores.</p>
          </div>
        </div>
      </main>
    </div>
  );
}