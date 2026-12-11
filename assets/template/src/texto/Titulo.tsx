// Frase de destaque em serifa que se monta palavra a palavra, no instante em que cada palavra é falada.
// Use só nos momentos-chave (4 a 6 por minuto): a legenda embaixo já carrega a narração inteira.
//
// Marcação do texto (as marcas podem abranger várias palavras):
//   *palavra*   destaque: itálico negrito dourado
//   _palavra_   destaque + sublinhado que corre da esquerda para a direita
//   (palavra)   destaque + elipse desenhada à mão em volta
//   ~palavra~   riscado: a palavra aparece e é riscada (fica cinza)
//   /           quebra de linha
// Ex.: "Um semeador / saiu para _semear_"
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COR, LAYOUT, SERIFA, W } from "../tema";
import { indice, norm, palavras, prog, saida } from "../tempo";

type Marca = "destaque" | "sublinhado" | "elipse" | "riscado";
type Token = { texto: string; marcas: Set<Marca>; quebra?: boolean };

export const lerMarcacao = (markup: string): Token[] => {
  const abertas = new Set<Marca>();
  const out: Token[] = [];
  for (let bruto of markup.split(/\s+/).filter(Boolean)) {
    if (bruto === "/") { out.push({ texto: "", marcas: new Set(), quebra: true }); continue; }
    const fecha: Marca[] = [];
    const pares: [string, string, Marca][] = [["*", "*", "destaque"], ["_", "_", "sublinhado"], ["(", ")", "elipse"], ["~", "~", "riscado"]];
    for (const [a, , m] of pares) if (bruto.startsWith(a)) { abertas.add(m); bruto = bruto.slice(1); }
    for (const [, b, m] of pares) {
      const re = new RegExp(`\\${b}([.,;:!?…”"]*)$`);
      if (re.test(bruto)) { fecha.push(m); bruto = bruto.replace(re, "$1"); }
    }
    out.push({ texto: bruto, marcas: new Set(abertas) });
    fecha.forEach((m) => abertas.delete(m));
  }
  return out;
};

/** Acha o tempo de cada palavra do título na narração, em ordem, a partir de `de`. */
const temposDoTitulo = (tokens: Token[], de: number): number[] => {
  const r: number[] = [];
  const inicio = palavras.findIndex((p) => p.de >= de - 0.05);
  let cursor = inicio < 0 ? palavras.length : inicio;
  let ultimo = de;
  for (const tk of tokens) {
    if (tk.quebra) { r.push(ultimo); continue; }
    const alvo = norm(tk.texto);
    let achou = -1;
    for (let i = cursor; i >= 0 && i < Math.min(palavras.length, cursor + 14); i++) if (norm(palavras[i].w) === alvo) { achou = i; break; }
    if (achou >= 0) { ultimo = palavras[achou].de; cursor = achou + 1; } else ultimo += 0.12;
    r.push(ultimo);
  }
  return r;
};

const Traco: React.FC<{ d: string; p: number; cor: string; largura: number; viewBox: string; style: React.CSSProperties }> = ({ d, p, cor, largura, viewBox, style }) =>
  p <= 0 ? null : (
    <svg viewBox={viewBox} preserveAspectRatio="none" style={{ position: "absolute", overflow: "visible", pointerEvents: "none", ...style }}>
      <path d={d} fill="none" stroke={cor} strokeWidth={largura} strokeLinecap="round" vectorEffect="non-scaling-stroke"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );

export const Titulo: React.FC<{
  texto: string;
  /** segundo a partir do qual as palavras são procuradas na narração */
  de: number;
  /** segundo em que o título some */
  ate: number;
  /** tempos manuais (um por palavra) — opcional */
  tempos?: number[];
  /** tudo de uma vez, em cascata rápida (para citações que não são faladas) */
  deUmaVez?: boolean;
  tamanho?: number;
  y?: number;
  cor?: string;
}> = ({ texto, de, ate, tempos, deUmaVez, tamanho = LAYOUT.tituloTamanho, y = LAYOUT.tituloY, cor = COR.texto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < de - 0.2 || t > ate + 0.6) return null;
  const tokens = lerMarcacao(texto);
  const ts = tempos ?? (deUmaVez ? tokens.map((_, i) => de + i * 0.07) : temposDoTitulo(tokens, de));
  const sai = prog(t, ate, ate + 0.45);

  const linhas: { tk: Token; t0: number }[][] = [[]];
  tokens.forEach((tk, i) => (tk.quebra ? linhas.push([]) : linhas[linhas.length - 1].push({ tk, t0: ts[i] })));

  return (
    <div style={{ position: "absolute", top: y, left: 60, width: W - 120, textAlign: "center", fontFamily: SERIFA, fontSize: tamanho, lineHeight: 1.0, color: cor, opacity: 1 - sai, filter: sai > 0 ? `blur(${sai * 4}px)` : undefined, transform: `translateY(${-sai * 8}px)` }}>
      {linhas.map((linha, li) => (
        <div key={li} style={{ whiteSpace: "nowrap" }}>
          {linha.map(({ tk, t0 }, wi) => {
            const o = prog(t, t0, t0 + 0.14, saida);
            if (o <= 0) return <span key={wi} style={{ display: "inline-block", opacity: 0, marginRight: "0.24em" }}>{tk.texto}</span>;
            const dest = tk.marcas.has("destaque") || tk.marcas.has("sublinhado") || tk.marcas.has("elipse");
            const risc = tk.marcas.has("riscado") ? prog(t, t0 + 0.25, t0 + 0.6) : 0;
            return (
              <span key={wi} style={{
                display: "inline-block", position: "relative", marginRight: "0.24em",
                opacity: o, transform: `translateY(${(1 - o) * 8}px)`, filter: o < 1 ? `blur(${(1 - o) * 5}px)` : undefined,
                fontStyle: dest ? "italic" : "normal", fontWeight: dest ? 700 : 400,
                color: risc > 0 ? COR.cinza : dest ? COR.ouro : cor,
              }}>
                {tk.texto}
                {tk.marcas.has("sublinhado") && (
                  <Traco d="M1,5 Q50,7.5 99,4" viewBox="0 0 100 10" p={prog(t, t0 + 0.12, t0 + 0.5)} cor={COR.ouro} largura={3}
                    style={{ left: "-2%", width: "104%", bottom: "-0.16em", height: "0.22em" }} />
                )}
                {tk.marcas.has("elipse") && (
                  <Traco d="M60,3 C88,3 99,12 97,22 C95,34 70,38 48,37 C22,36 2,30 3,19 C4,8 28,2 56,4 C70,5 80,8 86,12" viewBox="0 0 100 40"
                    p={prog(t, t0 + 0.15, t0 + 0.75)} cor={COR.ouroClaro} largura={2.4}
                    style={{ left: "-14%", width: "128%", top: "-0.1em", height: "1.35em" }} />
                )}
                {tk.marcas.has("riscado") && (
                  <Traco d="M0,5 Q50,3.5 100,5.5" viewBox="0 0 100 10" p={risc} cor={COR.ouro} largura={3.2}
                    style={{ left: "-3%", width: "106%", top: "0.42em", height: "0.2em" }} />
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Atalho: título que começa quando `trecho` é falado (procura a partir de `desde`). */
export const quando = (trecho: string, desde = 0) => {
  const i = indice(trecho, desde);
  return i < 0 ? desde : palavras[i].de;
};
