// Legenda karaokê de uma linha, em blocos de 3 a 5 palavras.
// Cada palavra: cinza antes de ser dita → dourada enquanto é dita → quase preta depois.
// A troca de bloco é seca, como nas referências.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COR, LAYOUT, SANS, W } from "../tema";
import { Palavra, palavras } from "../tempo";

const MAX_CARACTERES = 26;
const MAX_PALAVRAS = 5;

export const blocos = (lista: Palavra[] = palavras): Palavra[][] => {
  const out: Palavra[][] = [];
  let atual: Palavra[] = [];
  lista.forEach((p, i) => {
    const texto = [...atual, p].map((x) => x.w).join(" ");
    if (atual.length && (texto.length > MAX_CARACTERES || atual.length >= MAX_PALAVRAS)) { out.push(atual); atual = []; }
    atual.push(p);
    const prox = lista[i + 1];
    const pausa = prox ? prox.de - p.ate : 9;
    const curto = atual.map((x) => x.w).join(" ").length < 9;
    if ((/[.!?…:;]$/.test(p.w) || pausa > 0.4 || (/,$/.test(p.w) && !curto)) && atual.length) { out.push(atual); atual = []; }
  });
  if (atual.length) out.push(atual);
  return out;
};

export const Legenda: React.FC<{
  /** períodos (s) em que a legenda some, ex.: a assinatura final */
  escondida?: [number, number][];
  y?: number;
  tamanho?: number;
  /** cor da palavra já dita (use clara sobre cenas escuras) */
  corDita?: string;
}> = ({ escondida = [], y = LAYOUT.legendaY, tamanho = LAYOUT.legendaTamanho, corDita = COR.texto }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  if (escondida.some(([a, b]) => t >= a && t < b)) return null;
  const bs = blocos();
  const i = bs.findIndex((b, k) => t >= b[0].de - 0.05 && (k === bs.length - 1 || t < bs[k + 1][0].de - 0.05));
  if (i < 0) return null;
  const b = bs[i];
  const ultimo = b[b.length - 1];
  // some numa pausa longa ou depois da última palavra
  if (t > ultimo.ate + 1.2) return null;
  return (
    <div style={{ position: "absolute", top: y - tamanho * 0.65, left: 0, width: W, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: tamanho, letterSpacing: "-0.005em", whiteSpace: "nowrap" }}>
      {b.map((p, k) => {
        const cor = t < p.de ? COR.cinza : t < p.ate + 0.04 ? COR.ouroClaro : corDita;
        return <span key={k} style={{ color: cor }}>{p.w}{k < b.length - 1 ? " " : ""}</span>;
      })}
    </div>
  );
};
