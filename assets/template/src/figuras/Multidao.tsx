// Multidão: várias figuras em fileiras. As de trás ficam mais claras e menores (perspectiva).
// Coordenadas do mundo; a base de cada fileira vai de y (frente) até y - profundidade (fundo).
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { COR } from "../tema";
import { mistura, prog } from "../tempo";
import { POSES, Peao } from "./Peao";
import { No } from "../palco/Palco";

export const Multidao: React.FC<{
  x0: number; x1: number; y: number; quantas?: number; altura?: number; profundidade?: number; semente?: string;
  /** segundo em que as figuras surgem em cascata (escala 0,8→1 e opacidade) */
  surge?: number;
  /** índices de quem recebe halo */
  halos?: number[];
}> = ({ x0, x1, y, quantas = 14, altura = 220, profundidade = 120, semente = "m", surge, halos = [] }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const itens = Array.from({ length: quantas }).map((_, i) => ({
    i, x: x0 + random(semente + "x" + i) * (x1 - x0), prof: random(semente + "z" + i),
    h: altura * (0.85 + random(semente + "h" + i) * 0.25), olha: (random(semente + "o" + i) > 0.5 ? 1 : -1) as 1 | -1,
    braco: random(semente + "b" + i) > 0.8,
  })).sort((a, b) => a.prof - b.prof);
  return (
    <>
      {itens.map((p) => {
        const k = surge === undefined ? 1 : prog(t, surge + p.i * 0.06, surge + p.i * 0.06 + 0.4);
        if (k <= 0) return null;
        const escala = 0.72 + p.prof * 0.28;
        const cor = mistura(COR.silhuetaFundo, COR.silhueta, Math.pow(p.prof, 0.8));
        return (
          <No key={p.i} x={p.x} y={y - profundidade * (1 - p.prof)} escala={escala * (0.8 + 0.2 * k)} opacidade={k}>
            <Peao altura={p.h} cor={cor} olha={p.olha} pose={p.braco ? POSES.ergue : POSES.parado} halo={halos.includes(p.i) ? 1 : 0} semente={p.i} />
          </No>
        );
      })}
    </>
  );
};
