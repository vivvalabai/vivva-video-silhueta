// Terreno: colinas, chão, faixas de névoa, caminho, pedras, espinhos e terra arada.
// Tudo em coordenadas do mundo (ver palco/Palco.tsx). Peças pequenas vão dentro de <No>.
import React from "react";
import { random } from "remotion";
import { COR } from "../tema";

/** Linha de colinas suaves, preenchida até bem abaixo (cobre o que estiver atrás). */
export const Colina: React.FC<{ y: number; cor: string; largura?: number; amplitude?: number; ondas?: number; semente?: string; x?: number }> = ({ y, cor, largura = 7000, amplitude = 50, ondas = 3, semente = "c", x = 0 }) => {
  const n = 40;
  const pts: string[] = [];
  const f1 = 0.6 + random(semente + "f1") * 0.8, f2 = 1.7 + random(semente + "f2") * 1.2, fase = random(semente + "fs") * 6;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const yy = y - amplitude * (0.65 * Math.sin(u * Math.PI * ondas * f1 + fase) + 0.35 * Math.sin(u * Math.PI * ondas * f2 + fase * 2));
    pts.push(`${(u * largura).toFixed(1)},${yy.toFixed(1)}`);
  }
  return (
    <svg width={largura} height={y + 4000} style={{ position: "absolute", left: x - largura / 2, top: 0, overflow: "visible" }}>
      <path d={`M0,${y + 4000} L${pts.join(" L")} L${largura},${y + 4000} Z`} fill={cor} />
    </svg>
  );
};

/** Chão plano a partir de y, com leve degradê (mais claro no horizonte). */
export const Chao: React.FC<{ y: number; cor?: string; corPerto?: string; largura?: number; x?: number }> = ({ y, cor = COR.chao, corPerto = COR.chaoQuente, largura = 24000, x = 0 }) => (
  <div style={{ position: "absolute", left: x - largura / 2, top: y, width: largura, height: 4000, background: `linear-gradient(180deg, ${cor} 0px, ${corPerto} 900px, ${corPerto} 4000px)` }} />
);

/** Faixa horizontal de névoa (transparente → cor → transparente). */
export const FaixaNevoa: React.FC<{ y: number; altura?: number; cor?: string; forca?: number; largura?: number }> = ({ y, altura = 220, cor = "#F4EEE3", forca = 0.75, largura = 24000 }) => (
  <div style={{ position: "absolute", left: -largura / 2, top: y - altura / 2, width: largura, height: altura, opacity: forca,
    background: `linear-gradient(180deg, transparent 0%, ${cor} 50%, transparent 100%)` }} />
);

/** Caminho de terra batida atravessando o chão, com pegadas. */
export const Caminho: React.FC<{ x0: number; x1: number; y: number; espessura?: number }> = ({ x0, x1, y, espessura = 70 }) => {
  const passos = Math.floor((x1 - x0) / 46);
  return (
    <svg width={x1 - x0} height={espessura * 2} style={{ position: "absolute", left: x0, top: y - espessura, overflow: "visible" }}>
      <path d={`M0,${espessura * 0.9} C${(x1 - x0) * 0.3},${espessura * 0.6} ${(x1 - x0) * 0.6},${espessura * 1.25} ${x1 - x0},${espessura * 0.95} L${x1 - x0},${espessura * 1.6} C${(x1 - x0) * 0.6},${espessura * 1.9} ${(x1 - x0) * 0.3},${espessura * 1.2} 0,${espessura * 1.55} Z`} fill="#E9DDC0" />
      {Array.from({ length: passos }).map((_, i) => (
        <ellipse key={i} cx={20 + i * 46} cy={espessura * (1.2 + (i % 2 ? 0.08 : -0.08)) + Math.sin(i * 0.4) * 4} rx={7} ry={3.2} fill="#D6C59E" />
      ))}
    </svg>
  );
};

/** Grupo de pedras arredondadas. */
export const Pedras: React.FC<{ largura?: number; quantas?: number; semente?: string }> = ({ largura = 360, quantas = 9, semente = "p" }) => (
  <svg width={largura} height={110} style={{ overflow: "visible", display: "block" }}>
    {Array.from({ length: quantas }).map((_, i) => {
      const r = 18 + random(semente + i) * 30;
      const cx = (i + 0.5) * (largura / quantas) + (random(semente + "x" + i) - 0.5) * 20;
      const cy = 110 - r * 0.55;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.62} fill={COR.pedraSombra} />
          <ellipse cx={cx - r * 0.15} cy={cy - r * 0.12} rx={r * 0.78} ry={r * 0.45} fill={COR.pedra} />
        </g>
      );
    })}
  </svg>
);

/** Moita de espinhos: hastes escuras cheias de pontas. `crescer` (0–1) faz a moita subir. */
export const Espinhos: React.FC<{ largura?: number; altura?: number; crescer?: number; semente?: string }> = ({ largura = 300, altura = 150, crescer = 1, semente = "e" }) => {
  const hastes = 11;
  const d: string[] = [];
  for (let i = 0; i < hastes; i++) {
    const bx = (i + 0.5) * (largura / hastes);
    const h = altura * (0.55 + random(semente + i) * 0.45) * crescer;
    const inc = (random(semente + "i" + i) - 0.5) * 50;
    const tx = bx + inc, ty = altura - h;
    d.push(`M${bx},${altura} Q${bx + inc * 0.2},${altura - h * 0.5} ${tx},${ty}`);
    for (let k = 1; k <= 4; k++) {
      const u = k / 5;
      const px = bx + (tx - bx) * u, py = altura + (ty - altura) * u;
      const lado = k % 2 ? 1 : -1;
      d.push(`M${px},${py} l${lado * 14 * crescer},${-9 * crescer}`);
    }
  }
  return (
    <svg width={largura} height={altura} style={{ overflow: "visible", display: "block" }}>
      <path d={d.join(" ")} stroke={COR.espinho} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    </svg>
  );
};

/** Faixa de terra arada (terra boa), com sulcos. */
export const TerraArada: React.FC<{ x0: number; x1: number; y: number; altura?: number }> = ({ x0, x1, y, altura = 90 }) => (
  <svg width={x1 - x0} height={altura} style={{ position: "absolute", left: x0, top: y, overflow: "visible" }}>
    <rect x={0} y={0} width={x1 - x0} height={altura} rx={altura / 2} fill={COR.terra} />
    {[0.3, 0.55, 0.8].map((k, i) => (
      <path key={i} d={`M${altura * 0.4},${altura * k} Q${(x1 - x0) / 2},${altura * k + 5} ${x1 - x0 - altura * 0.4},${altura * k}`} stroke={COR.terraEscura} strokeWidth={4} fill="none" strokeLinecap="round" />
    ))}
  </svg>
);
