import Link from "next/link";
import { PackageOpen, ShoppingCart, Calculator, ShieldCheck, ArrowRight } from "lucide-react";

export default function Home() {
  const roles = [
    {
      id: "recepcion",
      title: "Recepción y Depósito",
      description: "Recepción de mercadería, captura de remitos y alertas.",
      icon: <PackageOpen className="w-8 h-8 text-emerald-400" />,
      href: "/recepcion",
      accent: "hover:border-emerald-500/50 hover:bg-emerald-500/10",
    },
    {
      id: "compras",
      title: "Abastecimiento",
      description: "Gestión de órdenes de compra, scoring y proveedores.",
      icon: <ShoppingCart className="w-8 h-8 text-blue-400" />,
      href: "/compras",
      accent: "hover:border-blue-500/50 hover:bg-blue-500/10",
    },
    {
      id: "administracion",
      title: "Finanzas y Administración",
      description: "Validación de facturas, notas de crédito y pagos.",
      icon: <Calculator className="w-8 h-8 text-purple-400" />,
      href: "/administracion",
      accent: "hover:border-purple-500/50 hover:bg-purple-500/10",
    },
    {
      id: "dueno",
      title: "Auditoría (Dueño)",
      description: "Dashboard de rentabilidad, semáforo de alertas.",
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      href: "/dueno",
      accent: "hover:border-amber-500/50 hover:bg-amber-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none" />

      <main className="max-w-5xl w-full z-10 flex flex-col items-center">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-sm font-medium text-emerald-400 mb-4 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Sistema GSS Activo (MVP)
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-sm">
            Gastronomy Supply <span className="text-emerald-500">Shield</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light">
            Blindaje financiero y logístico para tu local gastronómico.
            Selecciona tu rol para ingresar al sistema.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {roles.map((role) => (
            <Link key={role.id} href={role.href}>
              <div
                className={`group flex items-start p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm transition-all duration-300 cursor-pointer ${role.accent}`}
              >
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 group-hover:scale-110 transition-transform duration-300 mr-5 shadow-lg">
                  {role.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1 flex items-center gap-2">
                    {role.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {role.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors duration-300 self-center opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Orvian Solutions. Todos los derechos reservados.</p>
        </div>
      </main>
    </div>
  );
}
