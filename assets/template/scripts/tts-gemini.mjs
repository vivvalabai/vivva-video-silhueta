// Narração pelo Gemini (opção paga, centavos). Aceita qualquer formato de áudio devolvido e converte com FFmpeg.
// Uso: GEMINI_API_KEY no ambiente; node scripts/tts-gemini.mjs roteiro.txt public/audio/narracao.wav gemini-3.8-flash-tts Bodi
import fs from 'node:fs'; import {execFileSync} from 'node:child_process';
const [text, out, model, voice] = process.argv.slice(2);
const key = process.env.GEMINI_API_KEY; if (!key) throw new Error('GEMINI_API_KEY ausente');
const body = {contents: [{role: 'user', parts: [{text: fs.readFileSync(text, 'utf8')}]}],
  generationConfig: {responseModalities: ['AUDIO'], speechConfig: {voiceConfig: {prebuiltVoiceConfig: {voiceName: voice}}}}};
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {method: 'POST',
  headers: {'Content-Type': 'application/json', 'x-goog-api-key': key}, body: JSON.stringify(body), signal: AbortSignal.timeout(180000)});
if (!r.ok) { console.error(`HTTP ${r.status}`); process.exit(1); }
const d = await r.json(); const p = d.candidates?.[0]?.content?.parts?.map(x => x.inlineData || x.inline_data).find(x => x?.mimeType?.startsWith('audio/'));
if (!p) { console.error('sem áudio na resposta'); process.exit(1); }
const raw = Buffer.from(p.data, 'base64'); const mime = p.mimeType; console.log('mime:', mime);
const tmp = out + '.raw'; fs.writeFileSync(tmp, raw);
const pcm = /L16|pcm/i.test(mime); const rate = mime.match(/rate=(\d+)/)?.[1] || '24000';
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...(pcm ? ['-f', 's16le', '-ar', rate, '-ac', '1'] : []), '-i', tmp, '-ac', '1', '-ar', '24000', out]);
fs.unlinkSync(tmp); console.log('ok', out);
