// Tempo: tudo no estilo silhueta se prende à palavra falada (src/palavras.json).
import { Easing, interpolate } from "remotion";
import PALAVRAS from "./palavras.json";

export type Palavra = { w: string; de: number; ate: number };
export const palavras = PALAVRAS as Palavra[];

export const norm = (w: string) =>
  w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** Índice da 1ª palavra do trecho falado depois de `desde` (s). -1 se não achar. */
export const indice = (trecho: string, desde = 0): number => {
  const alvo = trecho.split(/\s+/).map(norm).filter(Boolean);
  for (let i = 0; i < palavras.length; i++) {
    if (palavras[i].de < desde - 0.01) continue;
    if (alvo.every((a, k) => palavras[i + k] && norm(palavras[i + k].w) === a)) return i;
  }
  return -1;
};

/** Segundo em que o trecho começa a ser falado (depois de `desde`). */
export const em = (trecho: string, desde = 0): number => {
  const i = indice(trecho, desde);
  if (i < 0) throw new Error(`Trecho não encontrado na narração: "${trecho}" (depois de ${desde}s)`);
  return palavras[i].de;
};

/** Segundo em que o trecho termina de ser falado. */
export const fimDe = (trecho: string, desde = 0): number => {
  const i = indice(trecho, desde);
  if (i < 0) throw new Error(`Trecho não encontrado na narração: "${trecho}" (depois de ${desde}s)`);
  return palavras[i + trecho.split(/\s+/).filter((x) => norm(x)).length - 1].ate;
};

export const suave = Easing.bezier(0.45, 0, 0.25, 1); // entra e sai devagar (padrão das referências)
export const saida = Easing.bezier(0.2, 0.7, 0.3, 1); // desacelera no fim

/** 0→1 entre a e b, com curva. */
export const prog = (t: number, a: number, b: number, curva = suave) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curva });

/** Opacidade de algo que existe de `a` até `b`, com entrada e saída suaves. */
export const faixa = (t: number, a: number, b: number, entra = 0.5, sai = 0.5) =>
  Math.min(prog(t, a, a + entra), 1 - prog(t, b - sai, b));

/** Mistura de duas cores hex (#rrggbb). */
export const mistura = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join("");
};
