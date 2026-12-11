// Céu e véu de clima. O <Ceu> fica atrás de tudo; o <Veu> fica sobre a cena (antes do texto)
// e multiplica uma cor sobre ela. Use `de`/`para` + `mudanca` para virar o clima durante a cena
// (ex.: noite cinza → amanhecer dourado quando o assunto muda de pecado para esperança).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CLIMAS, Clima } from "../tema";
import { mistura, prog } from "../tempo";

type Nome = keyof typeof CLIMAS;

export const climaNoTempo = (t: number, de: Nome, para?: Nome, mudanca?: [number, number]): Clima => {
  const a = CLIMAS[de];
  if (!para || !mudanca) return a;
  const b = CLIMAS[para];
  const k = prog(t, mudanca[0], mudanca[1]);
  return {
    ceuTopo: mistura(a.ceuTopo, b.ceuTopo, k), ceuBase: mistura(a.ceuBase, b.ceuBase, k),
    veu: mistura(a.veu, b.veu, k), veuForca: a.veuForca + (b.veuForca - a.veuForca) * k, luz: mistura(a.luz, b.luz, k),
  };
};

export const Ceu: React.FC<{ de?: Nome; para?: Nome; mudanca?: [number, number] }> = ({ de = "dia", para, mudanca }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const c = climaNoTempo(t, de, para, mudanca);
  return <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.ceuTopo} 0%, ${c.ceuBase} 55%, ${c.ceuBase} 100%)` }} />;
};

export const Veu: React.FC<{ de?: Nome; para?: Nome; mudanca?: [number, number] }> = ({ de = "dia", para, mudanca }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const c = climaNoTempo(t, de, para, mudanca);
  if (c.veuForca <= 0.005) return null;
  return <AbsoluteFill style={{ background: c.veu, mixBlendMode: "multiply", opacity: c.veuForca, pointerEvents: "none" }} />;
};
