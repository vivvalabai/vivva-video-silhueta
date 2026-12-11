// Tema do estilo silhueta: paleta, fontes, tamanhos e áreas seguras.
// Valores medidos nas referências (Dicas/2026-12-11-referencias-animacao-remotion/analise.md).
import { loadFont as carregarLiterata } from "@remotion/google-fonts/Literata";
import { loadFont as carregarFigtree } from "@remotion/google-fonts/Figtree";
import { loadFont as carregarMono } from "@remotion/google-fonts/DMMono";

export const W = 1080;
export const H = 1920;
export const FPS = 30;

const latim = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
export const SERIFA = carregarLiterata("normal", { weights: ["400", "500"], ...latim }).fontFamily;
carregarLiterata("italic", { weights: ["600", "700"], ...latim });
export const SANS = carregarFigtree("normal", { weights: ["600", "700"], ...latim }).fontFamily;
export const MONO = carregarMono("normal", { weights: ["400"], ...latim }).fontFamily;

export const COR = {
  // fundos
  pergaminho: "#F4E8CC",
  ceuTopo: "#E9E3D8",
  ceuBase: "#F2EADB",
  amarelo: "#F1DA99",
  // terreno (do longe para o perto)
  colinaLonge: "#E3DACA",
  colinaMeio: "#DCD1B9",
  chao: "#E1D7BB",
  chaoQuente: "#D8BD92",
  terra: "#B99D74",
  terraEscura: "#8F7556",
  trigo: "#D2BE8C",
  trigoEscuro: "#B59C66",
  // vida
  arvore: "#B6BD91",
  arvoreLuz: "#CCD1A9",
  tronco: "#7C6C55",
  agua: "#A9CFCB",
  // construções
  pedra: "#E7DBBE",
  pedraLuz: "#F0E6CE",
  pedraSombra: "#CDBE9C",
  portal: "#6E604C",
  terracota: "#C98B62",
  // figuras
  silhueta: "#1B1F13",
  silhuetaMeio: "#5F5A4C",
  silhuetaFundo: "#8A8270",
  fantasma: "#8A6A7E",
  // texto e destaques
  texto: "#2A2620",
  ouro: "#A7741A",
  ouroClaro: "#C99A45",
  ouroLuz: "#E9C77A",
  cinza: "#9C9682",
  cinzaEscuro: "#8C856A",
  sol: "#F6E2A6",
  solContorno: "#D9B866",
  espinho: "#6B5A45",
} as const;

// Climas: o céu e um véu de cor multiplicado sobre a cena inteira.
// A mesma cena pode passar de um clima para outro (ver <Clima> em palco/Clima.tsx).
export type Clima = { ceuTopo: string; ceuBase: string; veu: string; veuForca: number; luz: string };
export const CLIMAS: Record<"dia" | "dourado" | "entardecer" | "noite" | "cinza", Clima> = {
  dia: { ceuTopo: "#E9E3D8", ceuBase: "#F2EADB", veu: "#FFFFFF", veuForca: 0, luz: "#F6E2A6" },
  dourado: { ceuTopo: "#F0DDB0", ceuBase: "#F6EBCB", veu: "#F3D9A0", veuForca: 0.28, luz: "#F8DE95" },
  entardecer: { ceuTopo: "#E7C9A6", ceuBase: "#F1DDBF", veu: "#E9BE8E", veuForca: 0.32, luz: "#F5CF8E" },
  noite: { ceuTopo: "#4B4F5C", ceuBase: "#6A6C74", veu: "#5D6270", veuForca: 0.62, luz: "#E9D9A8" },
  cinza: { ceuTopo: "#C9C6C0", ceuBase: "#DAD6CD", veu: "#B9B6B0", veuForca: 0.35, luz: "#EDE4CC" },
};

// Posições fixas da tela (1080×1920). Áreas seguras de Reels/TikTok: nada importante
// na faixa dos ícones (direita, y 1000–1600) nem abaixo de y 1640.
export const LAYOUT = {
  rotuloY: 112,
  tituloY: 150, // topo do bloco do título
  tituloTamanho: 84,
  legendaY: 1560, // centro da linha da legenda (≈ 81% da altura)
  legendaTamanho: 50,
  horizonte: 1180, // linha média do chão nas cenas
};

// Assinatura final (troque pela sua marca).
export const MARCA = { nome: "Vivva Lab", site: "" };
