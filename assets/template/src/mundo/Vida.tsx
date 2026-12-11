// Vida: campo de trigo que balança, árvore de copa redonda e planta com estados.
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { COR } from "../tema";
import { mistura } from "../tempo";

/** Campo de trigo: hastes finas com espiga, balançando com o vento (ruído suave).
 *  Desenha numa faixa de x0 a x1, com a base em y. `crescer` (0–1) e `secar` (0–1) mudam o estado. */
export const Trigo: React.FC<{ x0: number; x1: number; y: number; altura?: number; densidade?: number; cor?: string; corEscura?: string; vento?: number; crescer?: number; secar?: number; semente?: string; profundidade?: number }> = ({
  x0, x1, y, altura = 150, densidade = 0.9, cor = COR.trigo, corEscura = COR.trigoEscuro, vento = 1, crescer = 1, secar = 0, semente = "t", profundidade = 70,
}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const n = Math.floor((x1 - x0) * densidade);
  const claro: string[] = [], escuro: string[] = [];
  const corC = mistura(cor, "#B9A27E", secar), corE = mistura(corEscura, "#8E7A5C", secar);
  for (let i = 0; i < n; i++) {
    const bx = x0 + random(semente + "x" + i) * (x1 - x0);
    const prof = random(semente + "z" + i); // 0 = fundo da faixa, 1 = frente
    const by = y - profundidade + prof * profundidade;
    const h = altura * (0.7 + random(semente + "h" + i) * 0.45) * (0.75 + prof * 0.35) * crescer;
    if (h < 2) continue;
    const ondula = noise2D(semente, bx * 0.0025 - t * 0.35, t * 0.15) * 0.22 * vento + Math.sin(t * 1.4 + bx * 0.01) * 0.04 * vento;
    const caida = secar * 0.55 * (random(semente + "c" + i) > 0.5 ? 1 : -1);
    const ang = ondula + caida + (random(semente + "a" + i) - 0.5) * 0.12;
    const tx = bx + Math.sin(ang) * h, ty = by - Math.cos(ang) * h;
    const cx = bx + Math.sin(ang * 0.4) * h * 0.5, cy = by - h * 0.55;
    const alvo = prof > 0.5 ? escuro : claro;
    alvo.push(`M${bx.toFixed(1)},${by.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}`);
    // espiga: traço curto e grosso na ponta
    if (crescer > 0.6) {
      const ex = tx + Math.sin(ang) * 16, ey = ty - Math.cos(ang) * 16;
      (prof > 0.5 ? escuro : claro).push(`M${tx.toFixed(1)},${ty.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`);
    }
  }
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={claro.join(" ")} stroke={corC} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d={escuro.join(" ")} stroke={corE} strokeWidth={2.8} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** Árvore de copa arredondada em dois tons, tronco fino. `balanco` faz a copa respirar com o vento. */
export const Arvore: React.FC<{ altura?: number; cor?: string; corLuz?: string; semente?: string; balanco?: number }> = ({ altura = 220, cor = COR.arvore, corLuz = COR.arvoreLuz, semente = "a", balanco = 1 }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const w = altura * 0.9;
  const copaY = altura * 0.42;
  const r = altura * 0.3;
  const s = noise2D(semente, t * 0.3, 0) * 4 * balanco;
  const bolas = [[-0.55, 0.15, 0.75], [0.5, 0.18, 0.72], [0, -0.25, 0.9], [-0.15, 0.2, 0.85], [0.25, 0.05, 0.8]];
  return (
    <svg width={w} height={altura} viewBox={`${-w / 2} 0 ${w} ${altura}`} style={{ overflow: "visible", display: "block" }}>
      <path d={`M-4,${altura} L-2.5,${copaY + r * 0.4} L2.5,${copaY + r * 0.4} L4,${altura} Z`} fill={COR.tronco} />
      <g transform={`translate(${s},0)`}>
        {bolas.map(([bx, by, br], i) => <circle key={i} cx={bx * r} cy={copaY + by * r} r={br * r * (0.92 + random(semente + i) * 0.16)} fill={cor} />)}
        <ellipse cx={-r * 0.12} cy={copaY - r * 0.42} rx={r * 0.62} ry={r * 0.34} fill={corLuz} />
      </g>
    </svg>
  );
};

/** Planta (de semente a pé crescido). crescer: 0–1. estado "seca" murcha e amarronza;
 *  "sufocada" fica pequena e acinzentada; "fruto" ganha espiga dourada. */
export const Planta: React.FC<{ crescer?: number; estado?: "viva" | "seca" | "sufocada" | "fruto"; mudanca?: number; altura?: number }> = ({ crescer = 1, estado = "viva", mudanca = 1, altura = 120 }) => {
  const h = altura * Math.max(0, crescer);
  const verde = "#8FA06A";
  const cor = estado === "seca" ? mistura(verde, "#A48A60", mudanca) : estado === "sufocada" ? mistura(verde, "#8D8A78", mudanca) : verde;
  const curva = estado === "seca" ? 0.6 * mudanca : 0;
  const tx = Math.sin(curva) * h * 0.6, ty = altura - h * (1 - curva * 0.35);
  const folha = (u: number, lado: number) => {
    const px = tx * u, py = altura - (altura - ty) * u;
    const ang = lado * (0.9 + curva * 0.8);
    const L = Math.min(34, h * 0.35);
    return `M${px},${py} q${Math.sin(ang) * L * 0.5},${-L * 0.6} ${Math.sin(ang) * L},${-Math.cos(ang) * L * 0.2} q${-Math.sin(ang) * L * 0.4},${L * 0.25} ${-Math.sin(ang) * L},${Math.cos(ang) * L * 0.2}`;
  };
  return (
    <svg width={80} height={altura} viewBox={`-40 0 80 ${altura}`} style={{ overflow: "visible", display: "block" }}>
      {h > 1 && <path d={`M0,${altura} Q${tx * 0.2},${altura - h * 0.5} ${tx},${ty}`} stroke={cor} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {h > altura * 0.25 && <path d={folha(0.45, -1) + " " + folha(0.7, 1)} fill={cor} />}
      {estado === "fruto" && h > altura * 0.8 && <ellipse cx={tx} cy={ty - 12} rx={8 * mudanca} ry={20 * mudanca} fill={COR.ouroLuz} />}
    </svg>
  );
};
