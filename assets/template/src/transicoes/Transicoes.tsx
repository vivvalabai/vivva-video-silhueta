// Transições do estilo (nunca há corte seco):
//  - <Dissolver>: a cena some até sobrar o pergaminho liso (para entrar um diagrama) e volta.
//  - <CartaoEnfase>: frase forte sobre fundo amarelo, 1 a 2 s.
//  - <Cortina>: um muro/pilar passa na frente da câmera; do outro lado já é outra cena.
//  - <Portal>: um anel dourado cresce até virar a moldura da próxima cena.
//  - <Assinatura>: cartão final com a marca.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COR, H, MARCA, MONO, SANS, W } from "../tema";
import { prog, suave } from "../tempo";
import { Muro } from "../mundo/Construcoes";

const useT = () => useCurrentFrame() / useVideoConfig().fps;

/** Mostra `children` (uma cena) com opacidade que respeita entradas/saídas por dissolução.
 *  Ex.: <Dissolver de={0} ate={20} entra={0} sai={0.8}>…cena…</Dissolver> */
export const Dissolver: React.FC<{ de: number; ate: number; entra?: number; sai?: number; children: React.ReactNode }> = ({ de, ate, entra = 0.8, sai = 0.8, children }) => {
  const t = useT();
  if (t < de || t > ate) return null;
  const o = Math.min(entra > 0 ? prog(t, de, de + entra) : 1, sai > 0 ? 1 - prog(t, ate - sai, ate) : 1);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/** Fundo amarelo de ênfase. O título vai por cima (com <Titulo>). */
export const CartaoEnfase: React.FC<{ de: number; ate: number; cor?: string }> = ({ de, ate, cor = COR.amarelo }) => {
  const t = useT();
  const o = Math.min(prog(t, de, de + 0.25), 1 - prog(t, ate - 0.35, ate));
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: cor, opacity: o }} />;
};

/** Muro que atravessa a tela da direita para a esquerda entre `de` e `ate`.
 *  Troque as cenas no meio (em `(de+ate)/2`), quando o muro cobre tudo. */
export const Cortina: React.FC<{ de: number; ate: number; largura?: number }> = ({ de, ate, largura = 1500 }) => {
  const t = useT();
  const k = prog(t, de, ate, suave);
  if (k <= 0 || k >= 1) return null;
  const x = W + 80 - k * (W + largura + 160);
  return (
    <div style={{ position: "absolute", left: x, top: -100 }}>
      <Muro largura={largura} altura={H + 200} />
    </div>
  );
};
export const meioDaCortina = (de: number, ate: number) => (de + ate) / 2;

/** A próxima cena (children) aparece dentro de um anel dourado que cresce de (x,y) até cobrir a tela. */
export const Portal: React.FC<{ de: number; dur?: number; x?: number; y?: number; children: React.ReactNode }> = ({ de, dur = 1.1, x = 540, y = 900, children }) => {
  const t = useT();
  if (t < de) return null;
  const k = prog(t, de, de + dur, suave);
  const r = 40 + k * 1500;
  const anel = 1 - prog(t, de + dur * 0.7, de + dur);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: k >= 1 ? undefined : `circle(${r}px at ${x}px ${y}px)` }}>{children}</AbsoluteFill>
      {anel > 0 && (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={x} cy={y} r={r} fill="none" stroke={COR.ouroClaro} strokeWidth={5} opacity={anel} />
          <circle cx={x} cy={y} r={r + 14} fill="none" stroke={COR.ouroLuz} strokeWidth={14} opacity={anel * 0.25} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Cartão final com a marca (3 a 4 s). Com `logo` (arquivo em public/, ex.: "marca/logo.png"),
 *  mostra a imagem do logo no lugar do nome escrito. */
export const Assinatura: React.FC<{ de: number; nome?: string; site?: string; logo?: string; larguraLogo?: number }> = ({ de, nome = MARCA.nome, site = MARCA.site, logo, larguraLogo = 620 }) => {
  const t = useT();
  const o = prog(t, de, de + 0.6);
  if (o <= 0) return null;
  const sobe = prog(t, de + 0.2, de + 1.0);
  return (
    <AbsoluteFill style={{ background: COR.pergaminho, opacity: o, alignItems: "center", justifyContent: "center" }}>
      {logo ? <Img src={staticFile(logo)} style={{ width: larguraLogo, transform: `translateY(${(1 - sobe) * 12}px)`, opacity: sobe }} /> :
      <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `translateY(${(1 - sobe) * 12}px)`, opacity: sobe }}>
        <svg width={54} height={54} viewBox="-27 -27 54 54">
          <circle r={24} fill="none" stroke={COR.texto} strokeWidth={2.6} />
          <path d="M-9,-8 L0,10 L9,-8" fill="none" stroke={COR.ouro} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 64, color: COR.texto, letterSpacing: "-0.02em" }}>{nome}<span style={{ color: COR.ouroClaro }}>.</span></span>
      </div>}
      {site && <div style={{ marginTop: 40, fontFamily: MONO, fontSize: 20, letterSpacing: "0.34em", color: COR.ouroClaro, opacity: prog(t, de + 0.6, de + 1.2) }}>{site}</div>}
    </AbsoluteFill>
  );
};
