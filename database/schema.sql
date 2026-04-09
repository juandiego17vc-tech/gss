-- ==============================================================================
-- GSS (Gastronomy Supply Shield) - MVP Database Schema - V1
-- ==============================================================================

-- Habilitar extensión pgcrypto para generación de UUIDs
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==========================================
-- 1. Tablas Base
-- ==========================================

-- Tabla de Usuarios (Extensión lógica de auth.users si se usa Supabase Auth)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE, -- Referencia a auth.users de Supabase (opcional para el MVP si usamos login simulado)
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  role TEXT NOT NULL CHECK (role IN ('recepcion', 'compras', 'administracion', 'dueno')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabla de Proveedores
CREATE TABLE IF NOT EXISTS public.proveedores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  cuit TEXT UNIQUE,
  contacto_whatsapp TEXT,
  email_reclamos TEXT,
  scoring_general DECIMAL(3,2) DEFAULT 5.00, -- 1.00 a 5.00
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 2. Flujo Logístico (Compras y Recepción)
-- ==========================================

-- Tabla de Órdenes de Compra (OC)
CREATE TABLE IF NOT EXISTS public.ordenes_compra (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proveedor_id UUID NOT NULL REFERENCES public.proveedores(id) ON DELETE CASCADE,
  nro_orden TEXT UNIQUE NOT NULL, -- Ej: OC-2023-0001
  estado TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador', 'enviada', 'recibida_parcial', 'completada', 'cancelada')),
  fecha_esperada DATE,
  monto_estimado DECIMAL(12,2),
  creado_por UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabla de Remitos (Recepciones de OC)
CREATE TABLE IF NOT EXISTS public.remitos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  orden_compra_id UUID NOT NULL REFERENCES public.ordenes_compra(id) ON DELETE CASCADE,
  nro_remito_proveedor TEXT, -- Es nulo hasta que llega
  estado_ingreso TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado_ingreso IN ('pendiente', 'completo', 'parcial', 'no_ingresado')),
  fecha_hora_llegada TIMESTAMP WITH TIME ZONE,
  url_foto_documento TEXT, -- Clave MVP: Foto obligatoria
  tiene_precios BOOLEAN DEFAULT false,
  firma_valida BOOLEAN DEFAULT false,
  nombre_local_correcto BOOLEAN DEFAULT true,
  fecha_correcta BOOLEAN DEFAULT true,
  observaciones TEXT,
  recibido_por UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabla de Reclamos (Disparadores de IA y bloqueos)
CREATE TABLE IF NOT EXISTS public.reclamos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  remito_id UUID NOT NULL REFERENCES public.remitos(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('faltante', 'dano', 'doc_error', 'otros')),
  descripcion TEXT NOT NULL,
  url_foto_evidencia TEXT, -- Clave MVP: Foto evidencia
  estado TEXT NOT NULL DEFAULT 'abierto' CHECK (estado IN ('abierto', 'n_c_solicitada', 'n_c_subida', 'cerrado')),
  notificado_whatsapp BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 3. Flujo Financiero (Bloqueos y Pagos)
-- ==========================================

-- Tabla de Facturas y Notas de Crédito
CREATE TABLE IF NOT EXISTS public.documentos_fiscales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proveedor_id UUID NOT NULL REFERENCES public.proveedores(id),
  remito_id UUID REFERENCES public.remitos(id), -- Opcional, puede amparar múltiples
  reclamo_id UUID REFERENCES public.reclamos(id), -- Si es una Nota de Crédito por un reclamo específico
  tipo_documento TEXT NOT NULL CHECK (tipo_documento IN ('factura', 'nota_credito', 'nota_debito')),
  nro_documento TEXT NOT NULL,
  monto DECIMAL(12,2) NOT NULL,
  url_documento TEXT,
  estado_validacion TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado_validacion IN ('pendiente', 'aprobado', 'rechazado')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabla de Órdenes de Pago (OP)
CREATE TABLE IF NOT EXISTS public.ordenes_pago (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proveedor_id UUID NOT NULL REFERENCES public.proveedores(id),
  estado TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador', 'bloqueada', 'autorizada', 'pagada', 'cancelada')),
  monto_total DECIMAL(12,2) NOT NULL,
  motivo_bloqueo TEXT, -- Se llena si un trigger o lógica la bloquea (ej: 'Reclamos pendientes')
  creado_por UUID REFERENCES public.users(id),
  autorizado_por UUID REFERENCES public.users(id),
  fecha_pago_programada DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- Funciones / Triggers (Mockups iniciales)
-- ==========================================

-- Trigger para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_ordenes_compra_updated_at
    BEFORE UPDATE ON public.ordenes_compra
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reclamos_updated_at
    BEFORE UPDATE ON public.reclamos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ordenes_pago_updated_at
    BEFORE UPDATE ON public.ordenes_pago
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- FIN DEL SCHEMA INICIAL
-- ==============================================================================
