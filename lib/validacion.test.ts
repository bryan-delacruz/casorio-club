import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  esEstadoValido,
  esFechaIso,
  esUuid,
  normalizarDuracion,
  normalizarSemana,
  validarMonto,
  validarMontoOpcional,
} from "./validacion.ts";

test("esUuid acepta UUIDs válidos y rechaza cadenas arbitrarias", () => {
  assert.equal(esUuid("550e8400-e29b-41d4-a716-446655440000"), true);
  assert.equal(esUuid("no-es-uuid"), false);
  assert.equal(esUuid(""), false);
});

test("validarMonto acepta positivos dentro de numeric(12,2) y rechaza negativos o overflow", () => {
  assert.equal(validarMonto("150.5"), "150.50");
  assert.equal(validarMonto("0"), null);
  assert.equal(validarMonto("-10"), null);
  assert.equal(validarMonto("10000000000"), null);
  assert.equal(validarMonto("NaN"), null);
});

test("validarMontoOpcional permite null o vacío, pero rechaza inválidos", () => {
  assert.deepEqual(validarMontoOpcional(null), { ok: true, valor: null });
  assert.deepEqual(validarMontoOpcional("   "), { ok: true, valor: null });
  assert.deepEqual(validarMontoOpcional("42"), { ok: true, valor: "42.00" });
  assert.deepEqual(validarMontoOpcional("-5"), { ok: false });
});

test("esFechaIso valida formato y fechas reales del calendario", () => {
  assert.equal(esFechaIso("2026-08-15"), true);
  assert.equal(esFechaIso("2026-02-30"), false);
  assert.equal(esFechaIso("15/08/2026"), false);
});

test("normalizarSemana rechaza NaN/Infinity y acota a ±260", () => {
  assert.deepEqual(normalizarSemana(null), { ok: true, valor: null });
  assert.deepEqual(normalizarSemana(NaN), { ok: false });
  assert.deepEqual(normalizarSemana(Infinity), { ok: false });
  assert.deepEqual(normalizarSemana(999), { ok: true, valor: 260 });
  assert.deepEqual(normalizarSemana(-999), { ok: true, valor: -260 });
});

test("normalizarDuracion rechaza NaN y acota a 1..260", () => {
  assert.deepEqual(normalizarDuracion(NaN), { ok: false });
  assert.deepEqual(normalizarDuracion(0), { ok: true, valor: 1 });
  assert.deepEqual(normalizarDuracion(100000), { ok: true, valor: 260 });
});

test("esEstadoValido solo acepta estados conocidos", () => {
  assert.equal(esEstadoValido("por_hacer"), true);
  assert.equal(esEstadoValido("haciendo"), true);
  assert.equal(esEstadoValido("hecho"), true);
  assert.equal(esEstadoValido("otro"), false);
});
