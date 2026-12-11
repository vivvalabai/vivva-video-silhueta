// Palco 2,5D: o mundo é feito de camadas em profundidades diferentes, e uma câmera
// passeia por ele. Camadas longe (z alto) se mexem pouco; camadas perto (z < 1) se mexem
// muito — isso é a paralaxe que dá a sensação de cinema sem 3D de verdade.
//
// Coordenadas do mundo: com a câmera em {x: 0, y: 960, zoom: 1}, a tela mostra
// x de -540 a 540 e y de 0 a 1920 no plano z = 1. O chão fica por volta de y = 1180.
//
// <Palco camera={[{ t: 0, x: 0, y: 960, zoom: 2.2 }, { t: 4, x: 0, y: 960, zoom: 1 }]}>
//   <Camada z={8}> ...colinas...</Camada>
//   <Camada z={1}> ...figuras...</Camada>
//   <Camada z={0.6}> ...trigo na frente...</Camada>
// </Palco>
import React, { createContext, useContext } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { H, W } from "../tema";
import { suave } from "../tempo";

export type Chave = { t: number; x: number; y: number; zoom: number };
type Cam = { x: number; y: number; zoom: number };

const CamCtx = createContext<Cam>({ x: 0, y: 960, zoom: 1 });

/** Posição da câmera no tempo t, com curva suave entre as chaves e uma deriva lenta
 *  (a câmera nunca para de vez: ≈ 1,2% de zoom a cada 10 s). */
export const camNoTempo = (chaves: Chave[], t: number, deriva = 0.0012): Cam => {
  const ks = [...chaves].sort((a, b) => a.t - b.t);
  if (t <= ks[0].t) return ks[0];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (t <= b.t) {
      const k = interpolate(t, [a.t, b.t], [0, 1], { easing: suave });
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, zoom: a.zoom * Math.pow(b.zoom / a.zoom, k) };
    }
  }
  const u = ks[ks.length - 1];
  return { ...u, zoom: u.zoom * (1 + deriva * (t - u.t)) };
};

export const Palco: React.FC<{ camera: Chave[]; children: React.ReactNode; deriva?: number }> = ({ camera, children, deriva }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const cam = camNoTempo(camera, t, deriva);
  return (
    <CamCtx.Provider value={cam}>
      <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
    </CamCtx.Provider>
  );
};

/** Uma camada do mundo. z = 1 é o plano das figuras; z > 1 é mais longe; z < 1 é mais perto.
 *  `nevoa` (0–1) mistura a camada com a cor do ar, como a distância faz (o escuro clareia
 *  bastante, o claro quase não muda). Padrão: cresce com z. Use nevoa={0} no sol. */
export const Camada: React.FC<{ z: number; nevoa?: number; corDoAr?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ z, nevoa, corDoAr = "#EFE8DC", children, style }) => {
  const cam = useContext(CamCtx);
  const id = "nevoa" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = 1 / z;
  const s = 1 + (cam.zoom - 1) * p;
  const n = nevoa ?? Math.max(0, Math.min(0.7, (z - 1) * 0.085));
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(corDoAr.slice(i, i + 2), 16) / 255);
  const k = 1 - n;
  return (
    <div style={{
      position: "absolute", left: 0, top: 0, width: 0, height: 0,
      transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-cam.x * p}px, ${-(H / 2 + (cam.y - H / 2) * p)}px)`,
      filter: n > 0.01 ? `url(#${id})` : undefined,
      ...style,
    }}>
      {n > 0.01 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={id} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={`${k} 0 0 0 ${n * r}  0 ${k} 0 0 ${n * g}  0 0 ${k} 0 ${n * b}  0 0 0 1 0`} />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
};

/** Posiciona algo no mundo pelo ponto de apoio (meio da base): x, y = onde toca o chão. */
export const No: React.FC<{ x: number; y: number; children: React.ReactNode; escala?: number; espelho?: boolean; opacidade?: number; style?: React.CSSProperties }> = ({ x, y, children, escala = 1, espelho, opacidade = 1, style }) =>
  opacidade <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, opacity: opacidade }}>
      <div style={{ position: "absolute", left: 0, bottom: 0, transform: `translateX(-50%) scale(${espelho ? -escala : escala}, ${escala})`, transformOrigin: "50% 100%", ...style }}>
        {children}
      </div>
    </div>
  );

export const useCamera = () => useContext(CamCtx);
