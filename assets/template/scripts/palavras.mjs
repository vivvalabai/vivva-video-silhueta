#!/usr/bin/env node
// Transcreve a narração com o Whisper local e mede o tempo de cada palavra (src/palavras.json).
// É a base de tudo no estilo silhueta: o título se monta palavra a palavra e a legenda karaokê
// pinta a palavra falada. Com --roteiro, o texto vem do roteiro aprovado e só o tempo vem do Whisper.
//
// Uso: node scripts/palavras.mjs public/audio/narracao.wav --roteiro roteiro.txt [--lead 0.3]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const audio = args[0];
if (!audio || audio.startsWith("--")) { console.error("Uso: node scripts/palavras.mjs <narracao.wav> [--roteiro roteiro.txt] [--lead 0.3]"); process.exit(1); }
const LEAD = Number(opt("--lead", "0.3"));
const idioma = opt("--idioma", "pt");
const roteiro = opt("--roteiro");

const achar = (nomes) => nomes.find((n) => { try { execFileSync("which", [n], { stdio: "ignore" }); return true; } catch { return false; } });
const whisper = achar(["whisper-cli", "whisper-cpp"]);
if (!whisper) { console.error("Whisper não encontrado. No Mac: brew install whisper-cpp"); process.exit(1); }
const modelo = opt("--modelo", [path.join(os.homedir(), ".cache/whisper/ggml-small.bin"), path.join(os.homedir(), ".cache/whisper/ggml-base.bin")].find((m) => fs.existsSync(m)));
if (!modelo) {
  console.error("Modelo do Whisper ausente. Baixe uma vez (~460 MB):\n  mkdir -p ~/.cache/whisper && curl -L -o ~/.cache/whisper/ggml-small.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small.bin");
  process.exit(1);
}

fs.mkdirSync("work", { recursive: true });
execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", audio, "-ar", "16000", "-ac", "1", "work/narracao-16k.wav"]);
execFileSync(whisper, ["-m", modelo, "-l", idioma, "-f", "work/narracao-16k.wav", "-ojf", "-ml", "1", "-sow", "-of", "work/whisper", "-np"], { stdio: "ignore" });
const bruto = JSON.parse(fs.readFileSync("work/whisper.json", "utf8"));
let palavras = bruto.transcription
  .map((s) => ({ w: s.text.trim(), de: s.offsets.from / 1000, ate: s.offsets.to / 1000 }))
  .filter((p) => p.w);

// Alinha as palavras do roteiro com as do Whisper (distância de edição) e herda os tempos.
const norm = (w) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
if (roteiro) {
  const r = fs.readFileSync(roteiro, "utf8").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  const a = palavras.map((p) => norm(p.w)), b = r.map(norm);
  const n = a.length, m = b.length;
  const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  const tempo = new Array(m).fill(null);
  let i = n, j = m;
  while (i > 0 && j > 0) {
    if (D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { tempo[j - 1] = palavras[i - 1]; i--; j--; }
    else if (D[i][j] === D[i - 1][j] + 1) i--;
    else j--;
  }
  // Palavras do roteiro sem par no Whisper ganham tempo interpolado entre as vizinhas.
  palavras = r.map((w, k) => {
    if (tempo[k]) return { w, de: tempo[k].de, ate: tempo[k].ate };
    const antes = tempo.slice(0, k).reverse().find(Boolean), depois = tempo.slice(k + 1).find(Boolean);
    const de = antes ? antes.ate : depois ? depois.de - 0.3 : 0;
    const ate = depois ? Math.max(de + 0.1, depois.de) : de + 0.3;
    return { w, de, ate };
  });
}

const saida = palavras.map((p) => ({ w: p.w, de: +(p.de + LEAD).toFixed(2), ate: +(p.ate + LEAD).toFixed(2) }));
fs.writeFileSync("src/palavras.json", JSON.stringify(saida, null, 1));
const dur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio]).toString());
let linha = "";
for (const p of saida) { linha += `${p.de.toFixed(2)} ${p.w}  `; if (/[.!?…:;]$/.test(p.w)) { console.log(linha); linha = ""; } }
if (linha) console.log(linha);
console.log(`\nNarração: ${dur.toFixed(2)} s. Sugestão: DURACAO = ${(dur + LEAD + 1.2).toFixed(1)} s antes da assinatura final.`);
console.log("Gravado: src/palavras.json (tempo de cada palavra; o título, a legenda e as ações usam esses tempos).");
