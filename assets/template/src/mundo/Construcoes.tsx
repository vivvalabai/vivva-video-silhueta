// Construções de pedra bege: casa (com ou sem telhado de telha), templo com colunas e muro.
// Apoio no meio da base: use dentro de <No x y>.
import React from "react";
import { COR } from "../tema";
import { mistura } from "../tempo";

/** Casa: bloco retangular, porta em arco escuro, janelas em arco, lado em sombra.
 *  `luz` acende as janelas (amarelo) — bom para noite e para "o interior". */
export const Casa: React.FC<{ largura?: number; altura?: number; janelas?: number; telhado?: boolean; luz?: number; andares?: number; porta?: number }> = ({ largura = 260, altura = 220, janelas = 2, telhado = false, luz = 0, andares = 1, porta = 0 }) => {
  const lado = largura * 0.16;
  const topo = telhado ? altura * 0.16 : 0;
  const portaL = largura * 0.2, portaA = Math.min(altura * 0.42, 110);
  const corJanela = luz > 0 ? `rgba(246, 214, 140, ${0.35 + luz * 0.65})` : COR.portal;
  return (
    <svg width={largura + lado} height={altura} viewBox={`${-(largura + lado) / 2} 0 ${largura + lado} ${altura}`} style={{ overflow: "visible", display: "block" }}>
      <rect x={largura / 2 - lado * 0.5} y={topo + 10} width={lado} height={altura - topo - 10} fill={COR.pedraSombra} />
      <rect x={-largura / 2 - lado * 0.5} y={topo} width={largura} height={altura - topo} fill={COR.pedra} />
      <rect x={-largura / 2 - lado * 0.5} y={topo} width={largura} height={8} fill={COR.pedraLuz} />
      {telhado && <path d={`M${-largura / 2 - lado * 0.5 - 14},${topo + 4} L${-lado * 0.25},${0} L${largura / 2 + lado * 0.5 + 10},${topo + 4} Z`} fill={COR.terracota} />}
      <path d={`M${-portaL / 2 - lado * 0.5},${altura} L${-portaL / 2 - lado * 0.5},${altura - portaA + portaL / 2} A${portaL / 2},${portaL / 2} 0 0 1 ${portaL / 2 - lado * 0.5},${altura - portaA + portaL / 2} L${portaL / 2 - lado * 0.5},${altura} Z`} fill={porta > 0 ? mistura(COR.portal, "#F7D98A", porta) : COR.portal} />
      {porta > 0 && <ellipse cx={-lado * 0.5} cy={altura} rx={portaL * (1.2 + porta)} ry={14} fill="#F7D98A" opacity={0.5 * porta} />}
      {Array.from({ length: andares }).map((_, a) =>
        Array.from({ length: janelas }).map((_, i) => {
          const jw = 22, jh = 34;
          const jx = -largura / 2 - lado * 0.5 + (largura / (janelas + 1)) * (i + 1) - jw / 2;
          const jy = topo + 28 + a * 70;
          if (jy + jh > altura - portaA - 12) return null;
          return <path key={`${a}-${i}`} d={`M${jx},${jy + jh} L${jx},${jy + jw / 2} A${jw / 2},${jw / 2} 0 0 1 ${jx + jw},${jy + jw / 2} L${jx + jw},${jy + jh} Z`} fill={corJanela} />;
        }),
      )}
    </svg>
  );
};

/** Templo: escadaria, colunas e frontão. */
export const Templo: React.FC<{ largura?: number; altura?: number; colunas?: number }> = ({ largura = 520, altura = 360, colunas = 6 }) => {
  const degraus = 4, dh = 14;
  const base = altura - degraus * dh;
  const topoCol = altura * 0.28;
  return (
    <svg width={largura + 80} height={altura} viewBox={`${-(largura + 80) / 2} 0 ${largura + 80} ${altura}`} style={{ overflow: "visible", display: "block" }}>
      <rect x={-largura / 2 + 20} y={topoCol} width={largura - 40} height={base - topoCol} fill={COR.pedraSombra} />
      <path d={`M${-largura / 2 - 10},${topoCol} L0,${altura * 0.08} L${largura / 2 + 10},${topoCol} Z`} fill={COR.pedra} />
      <rect x={-largura / 2 - 14} y={topoCol - 6} width={largura + 28} height={16} fill={COR.pedraLuz} />
      {Array.from({ length: colunas }).map((_, i) => {
        const cx = -largura / 2 + 30 + (i * (largura - 60)) / (colunas - 1);
        return <rect key={i} x={cx - 14} y={topoCol + 10} width={28} height={base - topoCol - 10} fill={COR.pedraLuz} />;
      })}
      {Array.from({ length: degraus }).map((_, i) => (
        <rect key={i} x={-largura / 2 - 20 - i * 16} y={base + i * dh} width={largura + 40 + i * 32} height={dh} fill={i % 2 ? COR.pedra : COR.pedraLuz} />
      ))}
    </svg>
  );
};

/** Muro ou pilar grande — também serve de "cortina" que passa na frente da câmera. */
export const Muro: React.FC<{ largura?: number; altura?: number }> = ({ largura = 400, altura = 2400 }) => (
  <svg width={largura} height={altura} style={{ overflow: "visible", display: "block" }}>
    <rect width={largura} height={altura} fill="#D9C9A3" />
    <rect width={largura * 0.1} height={altura} fill="#E8DBBC" />
    <rect x={largura * 0.86} width={largura * 0.14} height={altura} fill="#C9B78F" />
  </svg>
);
