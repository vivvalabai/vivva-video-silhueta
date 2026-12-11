// Diagramas de linha fina sobre fundo liso de pergaminho.
// Regras do estilo: traço ≈ 2,5 px, círculos que se desenham (9h, sentido horário, ≈ 0,7 s),
// setas que crescem, e foco progressivo: quando algo novo entra, o resto cai para ≈ 40%
// e o elemento ativo passa de escuro para dourado.
// Coordenadas: pixels da tela (1080×1920). Use dentro de um <AbsoluteFill>.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COR, SERIFA } from "../tema";
import { mistura, prog, saida } from "../tempo";

const useT = () => useCurrentFrame() / useVideoConfig().fps;

/** Fundo liso com círculos pontilhados quase invisíveis. */
export const FundoLiso: React.FC<{ cor?: string; opacidade?: number }> = ({ cor = COR.pergaminho, opacidade = 1 }) => (
  <AbsoluteFill style={{ background: cor, opacity: opacidade }}>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {[260, 420, 600].map((r, i) => (
        <circle key={i} cx={540} cy={900} r={r} fill="none" stroke="#E6D8B6" strokeWidth={1.4} strokeDasharray="2 9" opacity={0.7} />
      ))}
    </svg>
  </AbsoluteFill>
);

/** Estado visual de um elemento: entra em `de`, fica dourado em `ativo` (até `ativoAte`),
 *  e esmaece para 40% em `apaga`. Devolve { o, cor, k } para o elemento usar. */
export const estado = (t: number, de: number, opts: { ativo?: number; ativoAte?: number; apaga?: number; base?: string } = {}) => {
  const o = prog(t, de, de + 0.35, saida);
  const at = opts.ativo === undefined ? 0 : prog(t, opts.ativo, opts.ativo + 0.3) * (opts.ativoAte === undefined ? 1 : 1 - prog(t, opts.ativoAte, opts.ativoAte + 0.3));
  const ap = opts.apaga === undefined ? 0 : prog(t, opts.apaga, opts.apaga + 0.4);
  return { o: o * (1 - ap * 0.6), cor: mistura(opts.base ?? COR.texto, COR.ouroClaro, at), k: o };
};

/** Círculo que se desenha a partir das 9h, no sentido horário. */
export const CirculoDesenhado: React.FC<{ x: number; y: number; r: number; de: number; dur?: number; cor?: string; largura?: number; opacidade?: number; preenche?: string }> = ({ x, y, r, de, dur = 0.7, cor = COR.texto, largura = 2.6, opacidade = 1, preenche }) => {
  const t = useT();
  const p = prog(t, de, de + dur);
  if (p <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: opacidade }}>
      {preenche && <circle cx={x} cy={y} r={r} fill={preenche} opacity={prog(t, de + dur * 0.6, de + dur + 0.2)} />}
      <path d={`M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y}`} fill="none" stroke={cor} strokeWidth={largura}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" />
    </svg>
  );
};

/** Ícones de linha (estilo Lucide), desenhados num quadrado de 48×48 centrado em 0,0. */
const ICONES: Record<string, string> = {
  sol: "M0,-9 A9,9 0 1 1 0,9 A9,9 0 1 1 0,-9 M0,-20 L0,-14 M0,14 L0,20 M-20,0 L-14,0 M14,0 L20,0 M-14,-14 L-10,-10 M10,10 L14,14 M-14,14 L-10,10 M10,-10 L14,-14",
  pessoa: "M0,-14 A7,7 0 1 1 0,0 A7,7 0 1 1 0,-14 M-13,18 C-13,6 -6,3 0,3 C6,3 13,6 13,18",
  coracao: "M0,14 C-16,3 -18,-8 -10,-13 C-5,-16 0,-12 0,-7 C0,-12 5,-16 10,-13 C18,-8 16,3 0,14 Z",
  cruz: "M0,-18 L0,18 M-11,-6 L11,-6",
  semente: "M0,-14 C9,-6 9,8 0,14 C-9,8 -9,-6 0,-14 Z M0,-8 L0,10",
  pedra: "M-16,10 C-18,0 -10,-10 0,-10 C10,-10 18,-2 16,10 Z",
  espinho: "M-16,14 L16,-14 M-8,7 L-12,-1 M0,0 L6,8 M6,-5 L2,-13 M-4,3 L-13,6",
  terra: "M-18,4 L18,4 M-14,11 L14,11 M-4,4 L-4,-6 M-4,-6 C-10,-8 -12,-14 -10,-16 C-5,-14 -4,-10 -4,-6 M-4,-4 C2,-6 6,-12 4,-15 C0,-13 -3,-9 -4,-4",
  ave: "M-16,-2 Q-8,-10 0,2 Q8,-10 16,-2",
  balanca: "M0,-16 L0,16 M-10,16 L10,16 M-16,-10 L16,-10 M-16,-10 L-21,2 L-11,2 Z M16,-10 L11,2 L21,2 Z",
  check: "M-11,0 L-3,8 L12,-8",
};

/** Ícone dentro de um círculo, com rótulo opcional embaixo. */
export const IconeCirculo: React.FC<{ x: number; y: number; icone: keyof typeof ICONES | string; de: number; r?: number; rotulo?: string; ativo?: number; ativoAte?: number; apaga?: number; rotuloDestaque?: boolean }> = ({ x, y, icone, de, r = 58, rotulo, ativo, ativoAte, apaga, rotuloDestaque }) => {
  const t = useT();
  const e = estado(t, de, { ativo, ativoAte, apaga });
  if (e.k <= 0) return null;
  const p = prog(t, de, de + 0.6);
  const icp = prog(t, de + 0.25, de + 0.65, saida);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: e.o }}>
        <path d={`M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y}`} fill="none" stroke={e.cor} strokeWidth={2.6}
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" />
        <g transform={`translate(${x},${y}) scale(${(r / 34) * (0.85 + 0.15 * icp)})`} opacity={icp}>
          <path d={ICONES[icone] ?? icone} fill="none" stroke={e.cor} strokeWidth={2.2 * (34 / r)} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      {rotulo && (
        <div style={{ position: "absolute", left: x - 200, top: y + r + 14, width: 400, textAlign: "center", fontFamily: SERIFA, fontSize: 38,
          fontStyle: rotuloDestaque ? "italic" : "normal", fontWeight: rotuloDestaque ? 700 : 400, color: rotuloDestaque ? COR.ouro : e.cor === COR.texto ? COR.cinzaEscuro : e.cor, opacity: e.o * prog(t, de + 0.3, de + 0.7) }}>
          {rotulo}
        </div>
      )}
    </>
  );
};

/** Seta que cresce de (x0,y0) até (x1,y1), com ponta aberta. */
export const Seta: React.FC<{ x0: number; y0: number; x1: number; y1: number; de: number; dur?: number; cor?: string; ativo?: number; apaga?: number; tracejada?: boolean }> = ({ x0, y0, x1, y1, de, dur = 0.5, cor, ativo, apaga, tracejada }) => {
  const t = useT();
  const e = estado(t, de, { ativo, apaga, base: cor ?? COR.cinzaEscuro });
  const p = prog(t, de, de + dur);
  if (p <= 0) return null;
  const xe = x0 + (x1 - x0) * p, ye = y0 + (y1 - y0) * p;
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const L = 16;
  const ponta = `M${xe - L * Math.cos(ang - 0.5)},${ye - L * Math.sin(ang - 0.5)} L${xe},${ye} L${xe - L * Math.cos(ang + 0.5)},${ye - L * Math.sin(ang + 0.5)}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: e.o }}>
      <path d={`M${x0},${y0} L${xe},${ye}`} stroke={e.cor} strokeWidth={2.6} strokeLinecap="round" strokeDasharray={tracejada ? "6 8" : undefined} fill="none" />
      <path d={ponta} stroke={e.cor} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

/** Texto em serifa posicionado no diagrama (centralizado em x). */
export const TextoDiagrama: React.FC<{ x: number; y: number; texto: string; de: number; tamanho?: number; destaque?: boolean; ativo?: number; apaga?: number; ate?: number }> = ({ x, y, texto, de, tamanho = 42, destaque, ativo, apaga, ate }) => {
  const t = useT();
  const e = estado(t, de, { ativo, apaga, base: destaque ? COR.ouro : COR.texto });
  const fim = ate === undefined ? 1 : 1 - prog(t, ate, ate + 0.4);
  if (e.k <= 0 || fim <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 400, top: y - tamanho * 0.6, width: 800, textAlign: "center", fontFamily: SERIFA, fontSize: tamanho,
      fontStyle: destaque ? "italic" : "normal", fontWeight: destaque ? 700 : 400, color: e.cor, opacity: e.o * fim, transform: `translateY(${(1 - e.k) * 8}px)` }}>
      {texto}
    </div>
  );
};
