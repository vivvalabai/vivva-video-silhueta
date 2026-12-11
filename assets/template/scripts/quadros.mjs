// Quadros de conferência sem renderizar o vídeo: abre o navegador uma vez e tira fotos
// nos segundos pedidos. Gera out/quadros/<seg>.png e a folha out/quadros.png.
// Uso: node scripts/quadros.mjs 0.5 3 6.2 10   (ou: node scripts/quadros.mjs --cada 4)
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";

const args = process.argv.slice(2);
const comp = args.includes("--comp") ? args[args.indexOf("--comp") + 1] : "Video";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser });
const dur = composition.durationInFrames / composition.fps;
let tempos = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--comp" && args[i - 1] !== "--cada").map(Number);
if (args.includes("--cada")) { const c = Number(args[args.indexOf("--cada") + 1]); tempos = []; for (let t = 0.5; t < dur; t += c) tempos.push(+t.toFixed(2)); }
fs.mkdirSync("out/quadros", { recursive: true });
const arquivos = [];
for (const t of tempos) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const output = `out/quadros/${String(t.toFixed(2)).padStart(6, "0")}.png`;
  await renderStill({ composition, serveUrl, frame, output, puppeteerInstance: browser, scale: 0.5 });
  arquivos.push(output); console.log("ok", t, "s →", output);
}
await browser.close({ silent: true });
if (arquivos.length > 1) {
  const cols = Math.min(6, arquivos.length), rows = Math.ceil(arquivos.length / cols);
  const ins = arquivos.flatMap((a) => ["-i", a]);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...ins, "-filter_complex",
    arquivos.map((_, i) => `[${i}:v]scale=270:-1,drawtext=text='${tempos[i]}s':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(";") + ";" +
    arquivos.map((_, i) => `[v${i}]`).join("") + `xstack=inputs=${arquivos.length}:layout=` +
    arquivos.map((_, i) => `${(i % cols) * 270}_${Math.floor(i / cols) * 480}`).join("|") + `:fill=black`,
    "-frames:v", "1", "out/quadros.png"]);
  console.log("folha: out/quadros.png", `(${cols}x${rows})`);
}
