// Rótulo de seção: monoespaçada fina, minúsculas, letras bem espaçadas, cinza.
// Mostra o contexto: referência ("mateus 13 · 3"), "o problema", "pedimos"...
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COR, LAYOUT, MONO, W } from "../tema";
import { faixa } from "../tempo";

export const Rotulo: React.FC<{ texto: string; de: number; ate: number; y?: number; cor?: string }> = ({ texto, de, ate, y = LAYOUT.rotuloY, cor = COR.cinzaEscuro }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const o = faixa(t, de, ate, 0.5, 0.4);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 0, width: W, textAlign: "center", fontFamily: MONO, fontSize: 21, letterSpacing: "0.34em", textTransform: "lowercase", color: cor, opacity: o * 0.8 }}>
      {texto}
    </div>
  );
};
