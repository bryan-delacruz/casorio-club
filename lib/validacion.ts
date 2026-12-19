/**
 * Validaciones puras de entrada para las Server Actions de Casorio Club.
 * Mantienen las fronteras del servidor limpias y probables sin base de datos.
 */

export const MAX_TITULO_ACCION = 200;
export const MAX_NOTAS_ACCION = 2000;
export const MAX_NOTA_PAGO = 300;
export const MAX_MONTO = 9_999_999_999.99; // numeric(12, 2)
export const MIN_SEMANA = -260;
export const MAX_SEMANA = 260;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FECHA_ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const ESTADOS_VALIDOS = new Set(["por_hacer", "haciendo", "hecho"] as const);

export type EstadoValido = "por_hacer" | "haciendo" | "hecho";

export function esUuid(valor: string): boolean {
  return typeof valor === "string" && UUID_RE.test(valor);
}

export function esEstadoValido(valor: string): valor is EstadoValido {
  return ESTADOS_VALIDOS.has(valor as EstadoValido);
}

export function esFechaIso(valor: string): boolean {
  const match = FECHA_ISO_RE.exec(valor);
  if (!match) return false;
  const anio = Number(match[1]);
  const mes = Number(match[2]);
  const dia = Number(match[3]);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return (
    fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
  );
}

/** Devuelve el monto formateado a 2 decimales si es positivo y cabe en numeric(12,2). */
export function validarMonto(raw: string): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0 || n > MAX_MONTO) return null;
  return n.toFixed(2);
}

export function validarMontoOpcional(
  raw: string | null,
): { ok: true; valor: string | null } | { ok: false } {
  if (raw === null || !raw.trim()) return { ok: true, valor: null };
  const validado = validarMonto(raw);
  return validado ? { ok: true, valor: validado } : { ok: false };
}

export function normalizarSemana(
  valor: number | null,
): { ok: true; valor: number | null } | { ok: false } {
  if (valor === null) return { ok: true, valor: null };
  if (typeof valor !== "number" || !Number.isFinite(valor)) return { ok: false };
  return { ok: true, valor: Math.trunc(Math.max(MIN_SEMANA, Math.min(MAX_SEMANA, valor))) };
}

export function normalizarDuracion(
  valor: number,
): { ok: true; valor: number } | { ok: false } {
  if (typeof valor !== "number" || !Number.isFinite(valor)) return { ok: false };
  return { ok: true, valor: Math.trunc(Math.max(1, Math.min(MAX_SEMANA, valor))) };
}
