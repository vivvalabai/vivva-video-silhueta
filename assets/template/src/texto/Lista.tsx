// Lista numerada que entra item a item: "01 — festas", "02 — sacrifícios"...
// Cada item aparece quando é falado (ou no tempo dado em `t`).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COR, LAYOUT, MONO, SERIFA } from "../tema";
import { em, prog, saida } from "../tempo";

export const Lista: React.FC<{
  itens: { texto: string; t?: number }[];
  de: number;
  ate: number;
  y?: number;
  x?: number;
  tamanho?: number;
  /** itens já ditos ficam mais claros quando o próximo entra */
  foco?: boolean;
}> = ({ itens, de, ate, y = LAYOUT.tituloY + 10, x = 250, tamanho = 58, foco = false }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  if (t < de - 0.2 || t > ate + 0.6) return null;
  const sai = prog(t, ate, ate + 0.45);
  let desde = de - 0.05;
  const ts = itens.map((it) => {
    const v = it.t ?? em(it.texto.split(" ")[0].replace(/[*_~()]/g, ""), desde);
    desde = v + 0.05;
    return v;
  });
  return (
    <div style={{ position: "absolute", top: y, left: x, opacity: 1 - sai, filter: sai > 0 ? `blur(${sai * 4}px)` : undefined }}>
      {itens.map((it, i) => {
        const o = prog(t, ts[i], ts[i] + 0.2, saida);
        const apaga = foco && i < itens.length - 1 ? prog(t, ts[i + 1], ts[i + 1] + 0.3) * 0.55 : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 26, marginBottom: tamanho * 0.28, opacity: o * (1 - apaga), transform: `translateX(${(1 - o) * -14}px)` }}>
            <span style={{ fontFamily: MONO, fontSize: tamanho * 0.36, letterSpacing: "0.1em", color: COR.cinzaEscuro }}>{String(i + 1).padStart(2, "0")} —</span>
            <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 700, fontSize: tamanho, color: COR.ouro }}>{it.texto.replace(/[*_~()]/g, "")}</span>
          </div>
        );
      })}
    </div>
  );
};
