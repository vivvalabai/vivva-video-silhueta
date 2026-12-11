// O que está no ar: sol com brilho, pássaros, partículas de vento e poeira, sementes voando,
// raio de luz vindo de cima e nuvens em faixa.
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { COR } from "../tema";
import { prog, saida } from "../tempo";

/** Sol: disco claro com contorno fino mais escuro e brilho largo. `nasce` = segundo em que
 *  cresce de um ponto (≈ 1,2 s). `luz` muda a cor (use o clima). */
export const Sol: React.FC<{ raio?: number; nasce?: number; luz?: string; brilho?: number }> = ({ raio = 70, nasce, luz = COR.sol, brilho = 1 }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const k = nasce === undefined ? 1 : prog(t, nasce, nasce + 1.3, saida);
  const id = "sol" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const pulso = 1 + Math.sin(t * 0.8) * 0.02;
  if (k <= 0) return null;
  const R = raio * 4.2;
  return (
    <svg width={R * 2} height={R * 2} viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} style={{ position: "absolute", left: -R, top: -R, overflow: "visible", transform: `scale(${k})` }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={luz} stopOpacity={0.75 * brilho} />
          <stop offset="30%" stopColor={luz} stopOpacity={0.35 * brilho} />
          <stop offset="100%" stopColor={luz} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={R * pulso} fill={`url(#${id})`} />
      <circle r={raio} fill={luz} stroke={COR.solContorno} strokeWidth={1.6} />
    </svg>
  );
};

/** Bando de pássaros em "v" atravessando o céu entre `de` e `ate` (s). */
export const Passaros: React.FC<{ de: number; ate: number; x0?: number; x1?: number; y?: number; quantos?: number; semente?: string; cor?: string }> = ({ de, ate, x0 = -700, x1 = 700, y = 420, quantos = 5, semente = "p", cor = "#6E675A" }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  if (t < de || t > ate) return null;
  const k = (t - de) / (ate - de);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {Array.from({ length: quantos }).map((_, i) => {
        const ox = (random(semente + i) - 0.5) * 160, oy = (random(semente + "y" + i) - 0.5) * 90;
        const x = x0 + (x1 - x0) * k + ox, yy = y + oy + Math.sin(t * 2 + i) * 6;
        const asa = 6 + Math.sin(t * 9 + i * 1.7) * 5;
        return <path key={i} d={`M${x - 11},${yy - asa} Q${x - 5},${yy - asa * 0.3} ${x},${yy} Q${x + 5},${yy - asa * 0.3} ${x + 11},${yy - asa}`} stroke={cor} strokeWidth={2.2} fill="none" strokeLinecap="round" />;
      })}
    </svg>
  );
};

/** Partículas: "vento" (riscos horizontais curtos que correm), "poeira" (pontos dourados
 *  que flutuam) ou "sementes" (pontos que voam num arco a partir de x,y — use `de`). */
export const Particulas: React.FC<{ tipo: "vento" | "poeira" | "sementes"; x0?: number; x1?: number; y0?: number; y1?: number; quantas?: number; de?: number; ate?: number; semente?: string; forca?: number }> = ({
  tipo, x0 = -700, x1 = 700, y0 = 500, y1 = 1500, quantas = 30, de = 0, ate = 999, semente = "pt", forca = 1,
}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  if (t < de || t > ate + 2) return null;
  const itens: React.ReactNode[] = [];
  for (let i = 0; i < quantas; i++) {
    const r1 = random(semente + "a" + i), r2 = random(semente + "b" + i), r3 = random(semente + "c" + i);
    if (tipo === "vento") {
      const vel = 120 + r3 * 160;
      const larg = x1 - x0;
      const x = x0 + ((r1 * larg + (t - de) * vel) % larg);
      const y = y0 + r2 * (y1 - y0) + noise2D(semente, i, t * 0.4) * 20;
      const o = 0.25 + 0.5 * Math.max(0, Math.sin(t * 1.3 + i));
      itens.push(<rect key={i} x={x} y={y} width={22 + r3 * 40} height={3} rx={1.5} fill="#C9B184" opacity={o * forca} />);
    } else if (tipo === "poeira") {
      const x = x0 + r1 * (x1 - x0) + noise2D(semente + "x", i, t * 0.2) * 40;
      const y = y0 + r2 * (y1 - y0) + noise2D(semente + "y", i, t * 0.2) * 40 - ((t * 8 * (0.5 + r3)) % 60);
      const o = 0.3 + 0.5 * Math.max(0, Math.sin(t * 0.9 + i * 2));
      itens.push(<circle key={i} cx={x} cy={y} r={2 + r3 * 2.5} fill={COR.ouroLuz} opacity={o * forca} />);
    } else {
      // sementes: saem de (x0, y0) num arco para a frente (x1 indica o alcance) e caem em y1
      const atraso = r1 * 0.5;
      const k = prog(t, de + atraso, de + atraso + 0.9, (u) => u);
      if (k <= 0 || k >= 1) continue;
      const alcance = (x1 - x0) * (0.4 + r2 * 0.6);
      const x = x0 + alcance * k;
      const y = y0 + (y1 - y0) * k * k - Math.sin(k * Math.PI) * (60 + r3 * 70);
      itens.push(<circle key={i} cx={x} cy={y} r={3.2} fill={COR.ouroClaro} opacity={forca} />);
    }
  }
  return <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{itens}</svg>;
};

/** Raio de luz vindo de cima (graça, revelação). Centro em x, do topo até y. */
export const RaioDeLuz: React.FC<{ x: number; y: number; largura?: number; forca?: number; cor?: string }> = ({ x, y, largura = 260, forca = 1, cor = "#F8E3A3" }) => {
  const id = "raio" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  if (forca <= 0) return null;
  const topo = y - 2200;
  const faixa = (k: number, o: number, i: number) => (
    <polygon key={i} fill={`url(#${id})`} opacity={o}
      points={`${x - largura * 0.25 * k},${topo} ${x + largura * 0.25 * k},${topo} ${x + largura * k},${y} ${x - largura * k},${y}`} />
  );
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: forca }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={cor} stopOpacity={0} />
          <stop offset="0.7" stopColor={cor} stopOpacity={0.55} />
          <stop offset="1" stopColor={cor} stopOpacity={0.15} />
        </linearGradient>
      </defs>
      {[1.25, 0.95, 0.6].map((k, i) => faixa(k, 0.22, i))}
    </svg>
  );
};

/** Nuvem em faixa: elipses claras e achatadas. */
export const Nuvem: React.FC<{ largura?: number; cor?: string; semente?: string }> = ({ largura = 600, cor = "#F7F2E8", semente = "n" }) => (
  <svg width={largura} height={largura * 0.18} style={{ overflow: "visible", display: "block" }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <ellipse key={i} cx={largura * (0.12 + i * 0.15)} cy={largura * 0.12 - random(semente + i) * largura * 0.05} rx={largura * (0.12 + random(semente + "r" + i) * 0.08)} ry={largura * 0.05} fill={cor} />
    ))}
    <rect x={largura * 0.05} y={largura * 0.1} width={largura * 0.9} height={largura * 0.06} rx={largura * 0.03} fill={cor} />
  </svg>
);
