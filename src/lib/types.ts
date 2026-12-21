export type TipoEvento = "jornada" | "feria";

export type Jornada = {
  slug: string;
  nombre: string;
  tipo_evento?: TipoEvento;
  estado_evento?: "automatico" | "cancelado" | "aplazado";
  actualizado_en?: string;
  descripcion_corta: string;
  descripcion?: string;
  fecha_inicio: string;
  fecha_fin: string;
  localidad: string;
  concejo?: string;
  comarca?: string;
  producto_protagonista?: string;
  imagen?: string;
  menu?: string;
  precio?: string;
  horario?: string;
  participantes?: string[];
  enlaces_establecimientos?: { nombre: string; slug?: string; url?: string; desde?: string; hasta?: string }[];
  organizador?: string;
  imagen_credito?: string;
  imagen_licencia?: string;
  imagen_fuente_url?: string;
  direccion?: string;
  telefono?: string;
  reservas_url?: string;
  fuente_url: string;
  ultima_verificacion: string;
  seo_title?: string;
  seo_description?: string;
};

export type EstadoEstablecimiento = "activo" | "cerrado_temporalmente" | "cerrado";

export type Establecimiento = {
  nombre: string;
  slug: string;
  descripcion?: string;
  estado?: EstadoEstablecimiento;
  localidad?: string;
  concejo?: string;
  direccion?: string;
  telefono?: string;
  matanza_2026_desde?: string;
  matanza_2026_hasta?: string;
  web?: string;
  fuente_url?: string;
  ultima_verificacion?: string;
  notas?: string;
  actualizado_en?: string;
  jornadas?: Pick<Jornada, "slug" | "nombre" | "fecha_inicio" | "fecha_fin" | "descripcion_corta" | "tipo_evento">[];
};