"use client";

import { useState } from "react";
import { PackageOpen, Camera, Check, X, ArrowRight, UploadCloud, FileWarning, Search, ChevronRight } from "lucide-react";
import Link from "next/link";

// Datos de prueba (Mocks)
const MOCK_PEDIDOS = [
  { id: "OC-2023-0001", proveedor: "Distribuidora Los Andes", horaEsperada: "08:30 AM", items: 12 },
  { id: "OC-2023-0002", proveedor: "Lácteos del Sur", horaEsperada: "09:00 AM", items: 5 },
  { id: "OC-2023-0003", proveedor: "Carnes Premium", horaEsperada: "10:15 AM", items: 8 },
];

export default function RecepcionPage() {
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState<string | null>(null);
  
  // Estados de Validación Triple
  const [validacion, setValidacion] = useState({
    tienePrecios: null as boolean | null,
    fechaCorrecta: null as boolean | null,
    localCorrecto: null as boolean | null,
  });

  // Estado del Remito Foto
  const [remitoFoto, setRemitoFoto] = useState<boolean>(false);
  const [estadoItems, setEstadoItems] = useState<"completo" | "parcial" | "no_ingreso" | null>(null);

  const handleValidacion = (campo: keyof typeof validacion, valor: boolean) => {
    setValidacion(prev => ({ ...prev, [campo]: valor }));
  };

  const getPedido = () => MOCK_PEDIDOS.find(p => p.id === pedidoSeleccionado);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 md:p-6 pb-24">
      <header className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
            <PackageOpen className="w-5 md:w-6 h-5 md:h-6" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white">Recepción</h1>
        </div>
        <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
          Volver
        </Link>
      </header>

      <main className="max-w-3xl mx-auto space-y-6">
        
        {/* PANTALLA 1: Selección de Pedido */}
        {!pedidoSeleccionado && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
               Esperados Hoy ({MOCK_PEDIDOS.length})
            </h2>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Buscar proveedor o nro de orden..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            <div className="grid gap-3">
              {MOCK_PEDIDOS.map((pedido) => (
                <button
                  key={pedido.id}
                  onClick={() => setPedidoSeleccionado(pedido.id)}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all text-left group"
                >
                  <div>
                    <p className="font-semibold text-emerald-400 text-sm mb-1">{pedido.id}</p>
                    <h3 className="text-white font-medium">{pedido.proveedor}</h3>
                    <p className="text-slate-500 text-sm mt-1">{pedido.items} ítems • Esperado: {pedido.horaEsperada}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PANTALLA 2: Check-in y Auditoría */}
        {pedidoSeleccionado && (
          <div className="space-y-6 animate-fade-in bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-400 text-sm font-semibold">{getPedido()?.id}</p>
                <h2 className="text-xl font-bold text-white">{getPedido()?.proveedor}</h2>
              </div>
              <button 
                onClick={() => setPedidoSeleccionado(null)}
                className="text-sm text-slate-400 underline hover:text-white"
              >
                Cambiar
              </button>
            </div>

            <div className="w-full h-px bg-slate-800 my-4" />

            {/* SECCIÓN A: Auditoría Visual (La Foto es obligatoria) */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wider flex items-center gap-2">
                1. Evidencia Remito <span className="text-red-400">*</span>
              </h3>
              <button 
                onClick={() => setRemitoFoto(true)}
                className={`w-full flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed transition-all ${remitoFoto ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800'}`}
              >
                {remitoFoto ? (
                  <>
                    <Check className="w-10 h-10 text-emerald-400 mb-2" />
                    <p className="text-emerald-400 font-medium">Remito escaneado con éxito</p>
                    <span className="text-xs text-emerald-500/80 mt-1">Listo para análisis OCR</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-10 h-10 text-slate-400 mb-3" />
                    <p className="text-white font-medium">Capturar foto del remito</p>
                    <span className="text-slate-500 text-sm mt-1">Obligatorio para avanzar</span>
                  </>
                )}
              </button>
            </div>

            {/* SECCIÓN B: Validación Triple Rápida */}
            <div className="space-y-4 pt-4">
               <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                2. Validación Rápida
               </h3>
               
               <div className="grid gap-3">
                  {/* Pregunta 1 */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-sm text-slate-200">¿El remito tiene precios?</span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleValidacion('tienePrecios', true)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.tienePrecios === true ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >Sí</button>
                      <button 
                        onClick={() => handleValidacion('tienePrecios', false)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.tienePrecios === false ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >No</button>
                    </div>
                  </div>
                  
                  {/* Pregunta 2 */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-sm text-slate-200">¿A nombre de este local?</span>
                    <div className="flex gap-2">
                       <button 
                         onClick={() => handleValidacion('localCorrecto', true)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.localCorrecto === true ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >Sí</button>
                      <button 
                        onClick={() => handleValidacion('localCorrecto', false)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.localCorrecto === false ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >No</button>
                    </div>
                  </div>

                  {/* Pregunta 3 */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-sm text-slate-200">¿La fecha de entrega es correcta?</span>
                    <div className="flex gap-2">
                      <button 
                         onClick={() => handleValidacion('fechaCorrecta', true)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.fechaCorrecta === true ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >Sí</button>
                      <button 
                        onClick={() => handleValidacion('fechaCorrecta', false)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${validacion.fechaCorrecta === false ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                      >No</button>
                    </div>
                  </div>
               </div>
            </div>

            {/* SECCIÓN C: Control de Ítems */}
            <div className="space-y-3 pt-4">
               <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                3. Estado del Ingreso
               </h3>
               <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => setEstadoItems('completo')}
                    className={`p-3 rounded-lg border text-center text-sm font-medium transition-all ${estadoItems === 'completo' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'}`}
                  >Completo</button>
                  <button 
                    onClick={() => setEstadoItems('parcial')}
                    className={`p-3 rounded-lg border text-center text-sm font-medium transition-all ${estadoItems === 'parcial' ? 'bg-amber-500/20 border-amber-500 text-amber-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'}`}
                  >Faltante</button>
                  <button 
                    onClick={() => setEstadoItems('no_ingreso')}
                    className={`p-3 rounded-lg border text-center text-sm font-medium transition-all ${estadoItems === 'no_ingreso' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'}`}
                  >No Ingresó</button>
               </div>
            </div>

            {/* ERROR / WARNING PANEL si algo está mal */}
            {((validacion.tienePrecios === false || validacion.localCorrecto === false || validacion.fechaCorrecta === false || estadoItems === 'parcial')) && (
               <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 flex gap-3 animate-fade-in mt-6">
                 <FileWarning className="w-6 h-6 text-amber-500 shrink-0" />
                 <div>
                   <p className="text-amber-400 font-medium text-sm">Disparador de IA Activado</p>
                   <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                     Al hacer Check-in, el sistema aislará este remito e <strong>iniciará automáticamente un reclamo por Whatsapp</strong> al proveedor para solicitar Nota de Crédito.
                   </p>
                 </div>
               </div>
            )}

            {/* BOTÓN FINAL */}
            <button 
              disabled={!remitoFoto || estadoItems === null || validacion.tienePrecios === null || validacion.localCorrecto === null || validacion.fechaCorrecta === null}
              className="mt-8 w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-emerald-500 text-white hover:bg-emerald-400 active:scale-[0.98] drop-shadow-[0_0_15px_rgba(16,185,129,0.4)] disabled:drop-shadow-none"
            >
              Completar Check-in
              <ArrowRight className="w-5 h-5" />
            </button>

          </div>
        )}

      </main>
    </div>
  );
}